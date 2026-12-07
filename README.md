# Engineering & AI Portfolio

Personal portfolio covering clinical engineering, applied AI, software integration and neurotechnology.

**[Visit the live website](https://mahersheikhi.com/)** · [GitHub profile](https://github.com/mahersheikhi)

## Live demo

[**Open the portfolio →**](https://mahersheikhi.com/)

1. Select **View Projects** to explore the engineering and AI projects.
2. Open **CV (EN)** or **CV (DE)** to view either résumé as a PDF.
3. Try [**Clinical Flow**](https://mahersheikhi.com/clinical-flow-fde-case-study/dist/) and select **Run evaluation**. The demo shows how a missing field in a simulated referral is flagged for human review and recorded in an audit event. It uses synthetic data only and makes no clinical decisions.

## Featured projects

| Project | Focus |
| --- | --- |
| [PDF Policy RAG Assistant](https://github.com/mahersheikhi/PDF-based-RAG-assistant) | PDF ingestion, embeddings, semantic retrieval, optional local LLM, Docker |
| [EEG Signal Processing & Machine Learning](https://github.com/mahersheikhi/Machine-Learning-Classifier-for-Brain-Signals) | PyTorch channel-attention Transformer compared with logistic regression, SVM, random forest and MLP on identical synthetic EEG bandpower; three training seeds, ROC AUC and balanced accuracy |
| [Automated Stock Research Agent](https://github.com/mahersheikhi/automated-stock-research-agent) | Market data, explainable screening, Streamlit and Telegram demo |
| [NeuroScan AI](https://github.com/mahersheikhi/AI_NeuroScan) | Medical imaging research prototype |

## Website architecture

Static HTML portfolio hosted on GitHub Pages with a custom domain. `index.html` is the main entry point; `CNAME` defines the custom domain. Supporting assets include images and certificates.

## Local preview

```bash
python -m http.server 8000
```

Open http://localhost:8000 in your browser.

## Deployment

GitHub Pages serves the configured publishing branch. Preserve the custom domain configuration and review changes in a browser before sharing.

## Project scope

Linked projects are portfolio demonstrations and research prototypes, not validated medical systems or investment recommendations. See each project repository for setup instructions and limitations.
