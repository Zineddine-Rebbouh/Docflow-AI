import streamlit as st

st.set_page_config(page_title="DocuFlow Review", layout="wide")
st.title("DocuFlow - Review Queue")
st.caption("Streamlit review UI. Replace with React once the workflow stabilizes.")

uploaded = st.file_uploader("Upload an invoice", type=["pdf", "png", "jpg", "txt"])
if uploaded is not None:
    st.success(f"Received {uploaded.name} ({uploaded.size} bytes)")
    st.info("Extraction results will appear here once the worker is wired up.")
