from .model import train_and_save

if __name__ == "__main__":
    model = train_and_save()
    print("Model trained and saved.")
    print("Classes:", list(model.classes_))
