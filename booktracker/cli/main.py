#!/usr/bin/env python3
import json
import os
from pathlib import Path
from typing import Optional

import httpx
import typer
from rich.console import Console
from rich.table import Table
from rich import print as rprint

app = typer.Typer(help="BookTracker CLI — manage your books via the API")
console = Console()

CONFIG_PATH = Path.home() / ".booktracker_config.json"
DEFAULT_BASE_URL = "http://localhost:8000"


def _load_config() -> dict:
    if CONFIG_PATH.exists():
        return json.loads(CONFIG_PATH.read_text())
    return {}


def _save_config(data: dict):
    CONFIG_PATH.write_text(json.dumps(data, indent=2))


def _get_token() -> str:
    token = _load_config().get("token")
    if not token:
        rprint("[red]Not logged in. Run: booktracker login[/red]")
        raise typer.Exit(1)
    return token


def _base_url() -> str:
    return _load_config().get("base_url", DEFAULT_BASE_URL)


def _headers() -> dict:
    return {"Authorization": f"Bearer {_get_token()}"}


def _handle_error(response: httpx.Response):
    try:
        detail = response.json().get("detail", response.text)
    except Exception:
        detail = response.text
    rprint(f"[red]Error {response.status_code}: {detail}[/red]")
    raise typer.Exit(1)


@app.command()
def config(base_url: str = typer.Argument(DEFAULT_BASE_URL, help="API base URL")):
    """Set the API base URL."""
    data = _load_config()
    data["base_url"] = base_url.rstrip("/")
    _save_config(data)
    rprint(f"[green]Base URL set to:[/green] {base_url}")


@app.command()
def signup(
    username: str = typer.Option(..., prompt=True),
    email: str = typer.Option(..., prompt=True),
    password: str = typer.Option(..., prompt=True, hide_input=True),
):
    """Register a new account."""
    with httpx.Client() as client:
        r = client.post(
            f"{_base_url()}/auth/signup",
            json={"username": username, "email": email, "password": password},
        )
    if r.status_code == 201:
        rprint(f"[green]Account created for {username}. You can now login.[/green]")
    else:
        _handle_error(r)


@app.command()
def login(
    email: str = typer.Option(..., prompt=True),
    password: str = typer.Option(..., prompt=True, hide_input=True),
):
    """Login and store JWT token locally."""
    with httpx.Client() as client:
        r = client.post(f"{_base_url()}/auth/login", json={"email": email, "password": password})
    if r.status_code == 200:
        token = r.json()["access_token"]
        data = _load_config()
        data["token"] = token
        _save_config(data)
        rprint("[green]Logged in successfully.[/green]")
    else:
        _handle_error(r)


@app.command()
def add(
    title: str = typer.Option(..., prompt=True),
    author: str = typer.Option(..., prompt=True),
    status: str = typer.Option("wishlist", prompt=True, help="reading | completed | wishlist"),
    rating: Optional[float] = typer.Option(None),
    notes: Optional[str] = typer.Option(None),
):
    """Add a new book."""
    payload = {"title": title, "author": author, "status": status}
    if rating is not None:
        payload["rating"] = rating
    if notes:
        payload["notes"] = notes

    with httpx.Client() as client:
        r = client.post(f"{_base_url()}/books", json=payload, headers=_headers())
    if r.status_code == 201:
        book = r.json()
        rprint(f"[green]Book added:[/green] {book['title']} by {book['author']} (ID: {book['id']})")
    else:
        _handle_error(r)


@app.command(name="list")
def list_books():
    """List all your books."""
    with httpx.Client() as client:
        r = client.get(f"{_base_url()}/books", headers=_headers())
    if r.status_code != 200:
        _handle_error(r)

    books = r.json()
    if not books:
        rprint("[yellow]No books found.[/yellow]")
        return

    _render_books_table(books)


@app.command()
def update(
    book_id: int = typer.Argument(..., help="Book ID to update"),
    title: Optional[str] = typer.Option(None),
    author: Optional[str] = typer.Option(None),
    status: Optional[str] = typer.Option(None, help="reading | completed | wishlist"),
    rating: Optional[float] = typer.Option(None),
    notes: Optional[str] = typer.Option(None),
):
    """Update an existing book."""
    payload = {}
    if title:
        payload["title"] = title
    if author:
        payload["author"] = author
    if status:
        payload["status"] = status
    if rating is not None:
        payload["rating"] = rating
    if notes:
        payload["notes"] = notes

    if not payload:
        rprint("[yellow]No fields provided to update.[/yellow]")
        raise typer.Exit(0)

    with httpx.Client() as client:
        r = client.put(f"{_base_url()}/books/{book_id}", json=payload, headers=_headers())
    if r.status_code == 200:
        rprint(f"[green]Book {book_id} updated.[/green]")
    else:
        _handle_error(r)


@app.command()
def delete(
    book_id: int = typer.Argument(..., help="Book ID to delete"),
    confirm: bool = typer.Option(False, "--yes", "-y", help="Skip confirmation"),
):
    """Delete a book."""
    if not confirm:
        typer.confirm(f"Delete book ID {book_id}?", abort=True)

    with httpx.Client() as client:
        r = client.delete(f"{_base_url()}/books/{book_id}", headers=_headers())
    if r.status_code == 204:
        rprint(f"[green]Book {book_id} deleted.[/green]")
    else:
        _handle_error(r)


@app.command()
def search(query: str = typer.Argument(..., help="Search by title or author")):
    """Search books by title or author."""
    with httpx.Client() as client:
        r = client.get(f"{_base_url()}/books/search", params={"q": query}, headers=_headers())
    if r.status_code != 200:
        _handle_error(r)

    books = r.json()
    if not books:
        rprint(f"[yellow]No books found for '{query}'.[/yellow]")
        return
    _render_books_table(books)


@app.command(name="filter")
def filter_books(
    status: str = typer.Argument(..., help="reading | completed | wishlist"),
):
    """Filter books by status."""
    with httpx.Client() as client:
        r = client.get(f"{_base_url()}/books/filter", params={"status": status}, headers=_headers())
    if r.status_code != 200:
        _handle_error(r)

    books = r.json()
    if not books:
        rprint(f"[yellow]No books with status '{status}'.[/yellow]")
        return
    _render_books_table(books)


def _render_books_table(books: list[dict]):
    table = Table(show_header=True, header_style="bold cyan")
    table.add_column("ID", style="dim", width=5)
    table.add_column("Title", min_width=20)
    table.add_column("Author", min_width=15)
    table.add_column("Status", min_width=10)
    table.add_column("Rating", width=8)
    table.add_column("Notes", min_width=20)

    status_colors = {"reading": "yellow", "completed": "green", "wishlist": "blue"}

    for book in books:
        status = book["status"]
        color = status_colors.get(status, "white")
        rating = f"{'★' * int(book['rating'])}" if book.get("rating") else "—"
        notes = (book.get("notes") or "")[:40] + ("…" if len(book.get("notes") or "") > 40 else "")
        table.add_row(
            str(book["id"]),
            book["title"],
            book["author"],
            f"[{color}]{status}[/{color}]",
            rating,
            notes or "—",
        )

    console.print(table)


if __name__ == "__main__":
    app()
