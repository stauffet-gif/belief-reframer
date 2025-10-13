import streamlit as st
from groq import Groq

# Page setup
st.set_page_config(page_title="AI Belief-Cause-Effect Reframer", page_icon="🧠", layout="centered")

st.title("🧠 AI Belief-Cause-Effect Reframer")
st.write(
    "Enter a belief, its cause, and the desired effect, and the app will generate 14 practical, coaching-style reframes using Sleight of Mouth patterns."
)

# Input fields
belief = st.text_area(
    "💭 Enter the belief:",
    placeholder="e.g. I feel poor because I earn not enough"
)

cause = st.text_area(
    "⚡ Enter the cause of this belief:",
    placeholder="e.g. my salary isn’t enough to cover my needs"
)

effect = st.text_area(
    "🎯 Enter the desired effect or outcome:",
    placeholder="e.g. feel rich and content regardless of income"
)

# Get Groq API key
api_key = st.secrets["GROQ_API_KEY"]
client = Groq(api_key=api_key)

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

if st.button("✨ Generate Reframes") and belief and cause and effect:
    prompt = f"""
You are an NLP coach. Generate exactly 14 practical, example-driven reframes for this belief:

Belief: "{belief}"
Cause: "{cause}"
Effect: "{effect}"

Use the following 14 Sleight of Mouth patterns, one reframe per pattern, in this order:
{', '.join(patterns)}

For each pattern, write a **short, concrete example** showing how the person could reframe the belief and cause to achieve the desired effect.  
Incorporate cause-effect thinking and imaginative “3rd space” perspective where appropriate.  
Do **not just explain the pattern**, make it warm, actionable, and relatable.

Format:
Pattern Name: Example reframe

1–3 sentences per pattern.
"""

    with st.spinner("Generating reframes..."):
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.8,
            max_tokens=1600,
        )

    output = response.choices[0].message.content

    st.markdown("### 🪄 AI Sleight of Mouth Reframes")
    for line in output.split("\n"):
        if line.strip():
            st.write(line.strip())

    st.success("✅ Done! 14 practical reframes generated.")

st.caption("Built with Groq's Llama 3.3-70B model and practical Sleight of Mouth examples using belief, cause, and effect.")

