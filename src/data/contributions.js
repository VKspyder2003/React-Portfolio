export const contributionsData = [
    {
        repository: "WeblateOrg/weblate",
        title: "checks: make Kashida check less aggressive",
        description: "Updated character validation checks with Unicode-aware matching for Arabic script to prevent false positives and added robust testing suites.",
        technologies: ["Python", "Regex", "Unicode", "Testing"],
        url: "https://github.com/WeblateOrg/weblate/pull/21003",
        accent: "cyan",
        pr: "PR #21003",
        status: "Merged"
    },
    {
        repository: "WeblateOrg/weblate",
        title: "Return 202 Accepted for asynchronous project deletion API",
        description: "Updated project deletion REST API endpoint to return 202 Accepted response with Celery task metadata status URL, extending schema docs and tests.",
        technologies: ["Python", "Django", "Celery", "OpenAPI"],
        url: "https://github.com/WeblateOrg/weblate/pull/21020",
        accent: "cyan",
        pr: "PR #21020",
        status: "Merged"
    },
    {
        repository: "zeek/zeek",
        title: "Add telemetry metric for invalid checksums",
        description: "Instrumented C++ packet analyzers (IPv4, TCP, UDP, ICMP, Mobility) with bad checksum counters, exposed via get_checksum_stats() BIF, Prometheus telemetry, and BTest suites.",
        technologies: ["C++", "Zeek", "Prometheus", "BTest"],
        url: "https://github.com/zeek/zeek/pull/6090",
        accent: "cyan",
        pr: "PR #6090",
        status: "Merged"
    },
    {
        repository: "Johin2/self-heal",
        title: "Add RepairResult report export and --report CLI option",
        description: "Implemented report export capabilities (JSON/JSONL serialization) for RepairResult, unified diff-based traces, and added a --report CLI flag.",
        technologies: ["Python", "Serialization", "CLI", "Testing"],
        url: "https://github.com/Johin2/self-heal/pull/82",
        accent: "teal",
        pr: "PR #82",
        status: "Merged"
    },
    {
        repository: "SasanLabs/VulnerableApp",
        title: "Add Billion Laughs attack levels for XXE",
        description: "Implemented XML Entity Expansion (Billion Laughs) vulnerability levels, secure parsing limits, cooperative timeouts, and concurrency guards.",
        technologies: ["Java", "XML", "Cybersecurity", "JAXP"],
        url: "https://github.com/SasanLabs/VulnerableApp/pull/762",
        accent: "orange",
        pr: "PR #762",
        status: "Merged"
    },
    {
        repository: "SasanLabs/VulnerableApp",
        title: "Add secure Persistent XSS implementations",
        description: "Implemented secure Persistent XSS vulnerability levels utilizing pre-persistence input validation and HTML hex output encoding, alongside comprehensive unit test coverage.",
        technologies: ["Java", "Cybersecurity", "XSS", "Testing"],
        url: "https://github.com/SasanLabs/VulnerableApp/pull/805",
        accent: "orange",
        pr: "PR #805",
        status: "Merged"
    }
];
