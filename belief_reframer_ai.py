import streamlit as st
from openai import OpenAI
import os

st.set_page_config(page_title="AI Belief Reframer", page_icon="🧠", layout="centered")

st.title("🧠 AI Belief Reframer (Sleight of Mouth NLP)")
st.write("Enter any belief, and this app will use NLP Sleight of Mouth patterns to generate 14 thoughtful reframes using AI.")

belief = st.text_area("💭 Enter your belief:", placeholder="e.g. I'm not confident enough to speak up at meetings")

# If using Streamlit Secrets for API key
if "OPENAI_API_KEY" in st.secrets:
    api_key = st.secrets["OPENAI_API_KEY"]
else:
    api_key = st.text_input("🔑 Enter your OpenAI API key:", type="password")

if st.button("✨ Generate Reframes") and belief:
    if not api_key:
        st.warning("Please enter your OpenAI API key first.")
    else:
        client = OpenAI(api_key=api_key)
        prompt = f"""
You are an NLP expert and master of Sleight of Mouth patterns.
Generate thoughtful, natural, belief-changing reframes for this belief:

Belief: "{belief}"

For each of the 14 Sleight of Mouth patterns, give a 1–2 sentence reframe written in a warm, coaching style.
Include the pattern name before each answer.
"""
        with st.spinner("Generating reframes..."):
            response = client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.8,
                max_tokens=800,
            )
        output = response.choices[0].message.content
        st.markdown("### 🪄 AI Sleight of Mouth Reframes")
        st.write(output)
        st.success("✅ Done! 14 reframes generated.")

st.caption("Built with GPT + NLP Sleight of Mouth framework (Robert Dilts).")
