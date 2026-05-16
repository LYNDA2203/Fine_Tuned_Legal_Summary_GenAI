# model_loader.py

import os
from transformers import AutoTokenizer, AutoModelForCausalLM, pipeline
from peft import PeftModel

MODEL_NAME = "distilgpt2"
MODEL_PATH = "saved_legal_model"

print("Checking model path...")
print("Exists:", os.path.exists(MODEL_PATH))

# ✅ Load base model FIRST
print("Loading base model...")
base_model = AutoModelForCausalLM.from_pretrained(
    MODEL_NAME,
    device_map="auto"
)

# ✅ Load tokenizer from base model
tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)

# ✅ Attach LoRA adapter
print("Loading LoRA adapter...")
model = PeftModel.from_pretrained(base_model, MODEL_PATH)

# OPTIONAL (better performance)
# model = model.merge_and_unload()

# ✅ Create pipeline
summarizer = pipeline(
    "text-generation",
    model=model,
    tokenizer=tokenizer,
    max_new_tokens=200
)

print("✅ Model ready!")

def generate_summary(text):
    result = summarizer(
        f"Summarize legal text:\n{text}"
    )[0]["generated_text"]

    return result