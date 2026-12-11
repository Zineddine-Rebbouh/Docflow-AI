import argparse

import uvicorn


def serve(host: str, port: int, reload: bool) -> None:
    uvicorn.run("docuflow.api.app:app", host=host, port=port, reload=reload)


def main() -> None:
    parser = argparse.ArgumentParser(prog="docuflow")
    sub = parser.add_subparsers(dest="command", required=True)

    api = sub.add_parser("serve", help="run the HTTP API")
    api.add_argument("--host", default="127.0.0.1")
    api.add_argument("--port", type=int, default=8000)
    api.add_argument("--reload", action="store_true")

    args = parser.parse_args()
    if args.command == "serve":
        serve(args.host, args.port, args.reload)


if __name__ == "__main__":
    main()
