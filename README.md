# Student REST API

A REST API built with Express that performs create, read, update and delete operations on student records held in memory.

## Features

- Full CRUD on `/students`.
- JSON request and response bodies.
- `404 Not Found` for unknown student IDs.
- Sample data loaded at start-up.

## Technology

Node.js, Express

## Prerequisites

Node.js 18 or later, with npm

## Getting started

```bash
npm install
node server.js
```

The API runs at `http://localhost:3002`. Test it with Postman or `curl`.

## API reference

| Method | Path | Description |
|---|---|---|
| `GET` | `/students` | List all students |
| `GET` | `/students/:id` | Get one student |
| `POST` | `/students` | Create a student (`name`, `email`) |
| `PUT` | `/students/:id` | Update a student |
| `DELETE` | `/students/:id` | Delete a student |

## Project structure

| Path | Description |
|---|---|
| `server.js` | Express application and routes |

## Context

Experiment 10 of the web technologies laboratory course.
