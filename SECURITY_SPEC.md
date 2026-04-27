# PropTech Catalyst: Security & Deployment Specification

This document outlines the security architecture and best practices for the PropTech Catalyst platform, ensuring compliance with institutional data standards.

## 1. Data Invariants & PII Protection
*   **Encrypted Storage:** All buyer PII (Emails, Phone numbers) must be encrypted at rest using AES-256.
*   **Split-Collection Strategy:** Store public property data and private lead intent in separate databases to prevent accidental exposure during UI rendering.
*   **Lead Anonymization:** In the "Lead Analyzer" UI, PII should be masked (e.g., J*** M*****) until an authorized sales agent "Unlocks" the lead via an audit-logged action.

## 2. Neural Audit Security (AI Integrity)
*   **Model Poisoning Prevention:** Ensure the lead scoring logic is protected by a server-side "Reasoning Firewall" to prevent malicious actors from inflating their own intent scores.
*   **Explainability:** Every AI-generated recommendation must be accompanied by a "Neural Confidence Score" and listed source data points to prevent "Black Box" legal liability.

## 3. Identity & Access Control (RBAC)
| Role | Access Level | Permissions |
| :--- | :--- | :--- |
| **Sales Agent** | Tier 1 | View assigned leads, execute valuation audits. |
| **Portfolio Manager** | Tier 2 | Re-allocate leads, view global revenue ROI dashboard. |
| **Compliance Officer** | Tier 3 | Audit lead interaction logs and AI decision history. |

## 4. Threat Scenarios & Mitigations
*   **Scenario: Scraping Attack**
    *   *Mitigation:* Rate-limit the "Valuation Engine" to 5 hits per hour per user to prevent bots from harvesting hyper-local market data.
*   **Scenario: Privilege Escalation**
    *   *Mitigation:* Use JWT (JSON Web Tokens) with short TTL (Time-to-Live) and enforce server-side validation for every "Neural Audit" request.
*   **Scenario: Data Residency (Compliance)**
    *   *Mitigation:* For international deployments, ensure the GIS (Geographic Information System) data lake adheres to GDPR/CCPA by hosting data in origin-specific regions.

## 5. Deployment Best Practices
1.  **Strict Content Security Policy (CSP):** Prevent XSS by restricting image sources to authorized GIS providers and stock imagery CDNs.
2.  **Audit Logging:** Every interaction with the "Executive Strategy Engine" must be logged with a timestamp and UserID for SOC2 compliance.
3.  **Environment Variables:** Never commit API keys (MapPin, GIS, AI) to the repository. Use `.env.example` as a template for team synchronization.
