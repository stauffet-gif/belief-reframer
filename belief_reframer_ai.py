import streamlit as st
from groq import Groq

# Page setup
st.set_page_config(page_title="AI Belief Reframer", page_icon="🧠", layout="centered")

st.title("🧠 AI Belief Reframer (Sleight of Mouth NLP)")
st.write(
    "Enter any belief, and this app will use NLP Sleight of Mouth patterns to generate 14 thoughtful reframes using Groq's AI."
)

# Input belief
belief = st.text_area(
    "💭 Enter your belief:",
    placeholder="e.g. I’m not performing well enough at work"
)

# Get Groq API key from Streamlit secrets
api_key = st.secrets["GROQ_API_KEY"]
client = Groq(api_key=api_key)

# List of 14 specific patterns
patterns = [
    "Reality Strategy",
    "Model of the World",
    "Counter Example",
    "Intent",
    "Redefine",
    "Chunking Up",
    "Chunking Down",
    "Metaphor or Analogy",
    "Another Outcome",
    "Consequence",
    "Hierarchy of Criteria",
    "Apply to Self",
    "Changing Frame Size",
    "Meta Frame"
]

# Generate reframes
if st.button("✨ Generate Reframes") and belief:
    prompt = f"""
You are an NLP expert and master of Sleight of Mouth patterns.
Generate **exactly 14 reframes** for this belief:

Belief: "{belief}"

Use the following 14 patterns, **one reframe per pattern**, in this order:
{', '.join(patterns)}

Include the pattern name first, then the reframe. Each reframe should be 1–2 sentences, in a warm coaching style.
"""

    with st.spinner("Generating reframes..."):
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.8,
            max_tokens=1200,
        )

    output = response.choices[0].message.content

    # Display each pattern separately
    st.markdown("### 🪄 AI Sleight of Mouth Reframes")
    for line in output.split("\n"):
        if line.strip():
            st.write(line.strip())

    st.success("✅ Done! 14 reframes generated.")

st.caption("Built with Groq's Llama 3.3-70B model and your custom Sleight of Mouth patterns.")
