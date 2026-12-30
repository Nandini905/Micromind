# Micromind — 0-to-1 Product Case Study

**Role:** Product Management Intern | Product ideation, workflow design and technical prototyping  
**Context:** Enterprise microsite-building initiative at Times Internet (ET B2B), June–November 2026  
**Deliverable:** [Live interactive prototype](https://micromind-one.vercel.app/)

## Problem and opportunity

Traditional microsite creation involved repeated manual configuration and operational coordination. Through my hands-on experience delivering microsites, I identified an opportunity to make the creation journey more structured and easier for internal users.

## Product goal

Enable users to progress from selecting a microsite type, portal and template to editing, previewing and publishing through a coherent, guided workflow.

## My contribution

- Identified workflow pain points and proposed features for a new enterprise microsite-building product.
- Defined the user journey, feature requirements and workflow, translating the ideas into a functional eight-screen React prototype.
- Presented the complete interactive prototype to stakeholders, explaining the problem, proposed solution and anticipated operational benefits.
- Received approval for proposed ideas and collaborated with engineering as accepted features moved into implementation.
- Contributed to feature validation and execution; approved solutions are now being used by employees, based on my internship experience.

## Prototype workflow

```mermaid
flowchart TD
    A[Login] --> B[Microsite Type]
    B --> C[Portal Selection]
    C --> D[Template Gallery]
    D --> E[Dashboard]
    E --> F[Editor]
    F --> G[Preview]
    G --> H[Publish]
```

The interactive prototype demonstrates the proposed journey and interface decisions. It is not the company's production codebase or internal environment, and the prototype's publish screen does not represent a live publishing integration.

## Product decisions

| Decision | Rationale |
| --- | --- |
| Guided, sequential workflow | Make the next action clear and reduce unnecessary complexity. |
| Template-led creation | Reuse consistent layouts rather than starting from scratch. |
| User-controlled editing | Preserve flexibility for different microsite requirements. |
| Preview before publishing | Give users an opportunity to validate content and layout before launch. |

## Evidence and outcome

- Working, publicly accessible React/Vite prototype presented to stakeholders.
- Approved ideas taken forward for implementation with engineering collaboration.
- [Verified prototype CI run](https://github.com/Nandini905/Micromind/actions/runs/47770106612): four passing unit tests and a production Vite build (December 7, 2026). These are prototype engineering checks, not production adoption or publishing metrics.

## Success metrics I would track

- Median time to create a microsite
- Workflow completion rate and step-level drop-off
- Rework and support requests per launch
- Adoption and repeat usage among eligible employees

These are proposed measurement criteria, not claims of measured production impact.

## Related product initiative: Request Access

Separately, I proposed a self-service Request Access button to help employees submit access requests to authorized administrators, reducing reliance on manual follow-ups and simplifying approval routing.

---

*Public portfolio case study: this describes my own contribution and public prototype, not company source code, proprietary production screens, private employee data or confidential business metrics.*
