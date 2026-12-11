"""Fine-tuning entry point. Filled in when a training set exists."""


def main(config_path: str) -> None:
    raise NotImplementedError(f"training pipeline not implemented: {config_path}")


if __name__ == "__main__":
    main("ml/training/configs/train.yaml")
