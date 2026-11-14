export type ResearchType = "paper" | "book" | "specification" | "system" | "report";

export interface ResearchItem {
  id: string;
  title: string;
  type: ResearchType;
  description: string;
  venue?: string;
  year: string;
  link?: string;
  github?: string;
}

export const typeLabels: Record<ResearchType, string> = {
  paper: "Paper",
  book: "Book",
  specification: "Specification",
  system: "System",
  report: "Report",
};

export const researchItems: ResearchItem[] = [
  {
    id: "simd-vector-indexing",
    title: "High-Throughput SIMD Vector Indexing for Edge LLM Embeddings",
    type: "paper",
    description:
      "Memory-mapped HNSW vector graph runtime with AVX-512 and ARM Neon intrinsics for sub-millisecond similarity search on edge devices.",
    venue: "arXiv preprint",
    year: "2025",
    github: "https://github.com/amanx123",
  },
  {
    id: "async-actor-runtime",
    title: "Lock-Free Async Message Passing Runtime in Systems Rust",
    type: "paper",
    description:
      "Zero-allocation actor model runtime with MPMC ring-buffer queues for high-concurrency microservice execution.",
    venue: "arXiv preprint",
    year: "2025",
    github: "https://github.com/amanx123",
  },
  {
    id: "geo-distributed-raft",
    title: "Consensus Under Network Partitions: Speculative Leases in Raft",
    type: "paper",
    description:
      "Empirical study and protocol refinement for Raft consensus across multi-region datacenters, optimizing leader leases and log replication.",
    venue: "Research report",
    year: "2024",
    link: "https://github.com/amanx123",
  },
  {
    id: "zk-proof-gpu-acceleration",
    title: "Zero-Knowledge MSM Acceleration via Coalesced CUDA Kernels",
    type: "system",
    description:
      "Pippenger's Multi-Scalar Multiplication on GPU for zk-SNARK proof generation with dynamic thread-block memory management.",
    venue: "Open-source implementation",
    year: "2024",
    github: "https://github.com/amanx123",
  },
  {
    id: "lsm-tree-compaction-hybrid",
    title: "Hybrid Tiered-Leveled Compaction for High-Write Key-Value Stores",
    type: "system",
    description:
      "Benchmark comparison of hybrid compaction strategies under write-skewed workloads in LSM-tree storage engines.",
    venue: "Open-source implementation",
    year: "2024",
    github: "https://github.com/amanx123",
  },
  {
    id: "ebpf-telemetry-microkernel",
    title: "Deterministic eBPF Micro-Kernels for Ultra-Low Latency Telemetry",
    type: "system",
    description:
      "In-kernel packet inspection and metrics aggregation via eBPF ring buffers for microsecond-level observability.",
    venue: "Open-source implementation",
    year: "2024",
    github: "https://github.com/amanx123",
  },
  {
    id: "building-databases-book",
    title: "Building Database Engines: From B-Trees to Distributed Consensus",
    type: "book",
    description:
      "A practitioner's guide to storage engine internals — write-ahead logs, LSM trees, compaction, query planning, and distributed replication. Build a working database from scratch.",
    venue: "Self-published",
    year: "2025",
    link: "https://github.com/amanx123",
  },
  {
    id: "actor-model-spec",
    title: "The Actor Model for Systems Programmers: A Formal Specification",
    type: "specification",
    description:
      "A language-agnostic formal specification of the actor model for high-concurrency, fault-tolerant systems. Covers supervision hierarchies, message delivery guarantees, and backpressure protocols.",
    venue: "Open specification",
    year: "2025",
    link: "https://github.com/amanx123",
  },
  {
    id: "ai-infra-report",
    title: "Building AI Infrastructure: Lessons From Production",
    type: "report",
    description:
      "A technical report covering LLM serving architectures, RAG pipeline design, vector database selection, and cost optimization strategies from production deployments.",
    venue: "Technical report",
    year: "2024",
    link: "https://github.com/amanx123",
  },
];
