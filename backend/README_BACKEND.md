# Heritage VR Backend Architecture

This backend serves as the scalable engine for the Heritage VR platform. It is structured specifically to demonstrate the technical uniqueness of the hardware-software integration and underlying algorithms as outlined in the patent's Invention Disclosure Form (IDF).

## Patent Mapping (IDF Reference)

This codebase translates the conceptual goals of the platform into concrete, patentable technical workflows.

### 1. The Data Pipeline (`core/data_pipeline.py`)
**The Challenge:** The analyst noted that digitizing heritage sites is broad. 
**The Technical Solution:** This module demonstrates the exact algorithmic process:
- **Ingestion:** API layers accept raw `.las` (LiDAR) formats.
- **Algorithm (Denoising):** Implements **Statistical Outlier Removal (SOR)** to mathematically compute mean distances and remove noise from the point cloud.
- **Spatial Indexing:** Extracts geocoordinates for PostGIS integration.

### 2. The Processing Engine (`core/processing_engine.py`)
**The Challenge:** Stating "low latency VR" is insufficient. 
**The Technical Solution:** This module details the processing required to render VR on mobile devices:
- **Algorithm (Decimation):** Implements **Quadric Error Metrics (QEM)** to iteratively collapse mesh edges.
- **LOD Generation:** Segments the reduced mesh into an **Octree / Bounding Volume Hierarchy (BVH)**.
- **Edge Streaming:** Details the **Frustum Culling** algorithm where the client's look-vector queries the Octree to stream only visible high-res chunks.

### 3. The AI Mechanism (`core/ai_mechanism.py`)
**The Challenge:** "AI detects the object" lacks technical workflow.
**The Technical Solution:** This module shows the three-step structural connection:
- **Raycasting:** Mathematically translates a VR interaction coordinate back to a real-world Lat/Lon.
- **Vector Embeddings:** Uses the coordinate to query a **Vector Database** for high-dimensional semantic tags (Cultural mapping).
- **Relational Mapping:** intercepts the semantic tags to run a parameterized query against the **PostgreSQL E-commerce Database**, dynamically mapping a spatial VR coordinate to a physical artisan product SKU.

## Getting Started

1. Set up a virtual environment: `python -m venv venv`
2. Install dependencies: `pip install -r requirements.txt`
3. Run the FastAPI server: `uvicorn main:app --reload`
4. Access the API documentation at `http://localhost:8000/docs`
