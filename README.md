# ADS Challenge (ADSC)

The Architecture Design Session (ADS) Challenge was an internal Microsoft program used to train Cloud Solution Architects (CSAs) on how to conduct architecture design sessions with customers. This repository is an archive of the modular content artifacts from that program.

Content is authored in Markdown with variable placeholders and compiled into PDF documents at build time using a Node.js-based tool. The system is designed so that **scenarios** compose reusable **modules** into customer-specific narratives, with persona names, company details, and other variables injected via a YAML build configuration.

## Repository Structure

```
.
├── adsc_FSI_CloudMigration/   # Scenario: FSI cloud migration (Contoso Insurance)
├── adsc_Starter/              # Starter template for new scenarios
├── mock_SmallWebApp/          # Mock discovery session: small web application
├── mod_ClaimsManagement/      # Module: claims management
├── mod_CustomBrandedPortals/  # Module: custom-branded partner portals
├── mod_HelpDesk/              # Module: help desk application
├── mod_Starter/               # Starter template for new modules
└── utils_generatePdf/         # Build tool: Markdown-to-PDF generator
```

### Naming Conventions

| Prefix   | Description |
|----------|-------------|
| `adsc_`  | A full **scenario** — composes one or more modules into a complete ADS Challenge session |
| `mod_`   | A reusable **module** — a self-contained topic area that can be included by any scenario |
| `mock_`  | A **mock discovery** — a standalone practice session with its own artifacts |
| `utils_` | **Tooling** used in the build process |

## Content Architecture

### Scenarios vs. Modules

**Scenarios** (`adsc_*`) are the top-level deliverables. Each scenario tells a complete customer story by composing one or more **modules** (`mod_*`). Modules are designed to stand alone and be reusable across scenarios.

A scenario's `build.yml` references the modules it includes and defines the variables (company name, persona details, etc.) that get injected into both the scenario content and the module content.

### Audiences

Each content package produces two documents:

- **Attendee** — the participant-facing document with the customer scenario
- **Facilitator** — includes everything in the attendee document plus facilitator notes, personas, and coaching guidance

### Content Formats

Content supports two directory structures per package:

**Single-file** (used by modules):
```
content/
├── attendee.md
└── facilitator.md
```

**Multi-file** (used by scenarios):
```
content/
├── attendee/
│   ├── 00_Disclaimer.md
│   ├── 01_Contents.md
│   ├── 02_Objectives.md
│   └── 03_Content.md
└── facilitator/
    ├── 00_Disclaimer.md
    ├── 01_Contents.md
    ├── 02_Objectives.md
    ├── 03_Content.md
    └── 04_Personas.md
```

In the multi-file format, files are ordered by their numeric prefix (`00_`, `01_`, etc.). The filename after the prefix becomes the section title, with dashes replaced by spaces (e.g., `03_Customer-Situation.md` becomes "Customer Situation").

### Other Folders

- **`artifacts/`** — Source files (Visio diagrams, PSD files, etc.) for media included with the content
- **`content/media/`** — Distributable versions of artifacts (PDF, PNG, JPG) referenced by the Markdown

## Variable System (Templatization)

Content files use `{{placeholder}}` syntax for variable injection. Variables are defined in each package's `build.yml`.

### build.yml Structure

```yaml
title:
  Contoso Insurance
subtitle:
  Cloud Migration and Modernization
version:
  1.0.7
purpose:
  Migrating an on-prem infrastructure to the cloud...
tags:
  [FSI]
config: {
  build: [
    # References to module repositories to include
  ],
  company: {
    long: Contoso Ltd.,
    short: Contoso
  },
  personas: [
    cio: {
      name: { first: Casey, last: Jensen },
      title: CIO,
      gender: { lower: he, upper: He, plower: his, pupper: His }
    }
  ]
}
```

### Reserved Words

| Key | Placeholder | Description |
|-----|-------------|-------------|
| `title` | `{{title}}` | Document title |
| `subtitle` | `{{subtitle}}` | Document subtitle |
| `version` | `{{version}}` | Document version |
| `purpose` | `{{purpose}}` | Brief summary of the content's objectives |

### Custom Variables

Variables support dot-notation for nested access:

| Definition | Placeholder | Output |
|------------|-------------|--------|
| `company.long: Contoso Ltd.` | `{{company.long}}` | Contoso Ltd. |
| `company.short: Contoso` | `{{company.short}}` | Contoso |
| `cio.name.first: Casey` | `{{cio.name.first}}` | Casey |
| `cio.gender.upper: He` | `{{cio.gender.upper}}` | He |

### Localization

Variables can be culture-specific or invariant:

```yaml
variables: [
  en-us: { snack: fries },
  en-uk: { snack: chips },
  invariant: { name: { first: John } }
]
```

### Content Placeholder

The `{{mod_content}}` placeholder in a scenario's content marks where module content gets inserted during the build.

### Variable Scoping

Child modules can override parent variables. If a scenario defines `name.first: John` and an included module defines `name.first: Jane`, the module's content will use "Jane" while the scenario's own content continues to use "John".

## Generating PDFs

The `utils_generatePdf/` directory contains a Node.js tool that converts the Markdown content into styled PDF documents.

### Prerequisites

- [Node.js](https://nodejs.org/) (the tool was built against the Node.js version available circa 2018)
- npm

### Install Dependencies

```bash
cd utils_generatePdf
npm install
```

This installs:
- **puppeteer** — headless Chrome for PDF rendering
- **showdown** — Markdown-to-HTML conversion (GitHub flavor)
- **js-yaml** — YAML parsing for `build.yml`
- **minimist** — CLI argument parsing

### Usage

```bash
node utils_generatePdf/index.js -b <build.yml> -f <content-folder> [-o <output.pdf>]
```

| Flag | Description |
|------|-------------|
| `-b` | Path to the `build.yml` file |
| `-f` | Path to the content folder (e.g., `content/attendee` or `content/facilitator`) |
| `-o` | _(Optional)_ Output filename. Defaults to `<title>.pdf` derived from `build.yml` |

### Example

```bash
# Generate the attendee PDF for the FSI Cloud Migration scenario
node utils_generatePdf/index.js \
  -b adsc_FSI_CloudMigration/build.yml \
  -f adsc_FSI_CloudMigration/content/attendee

# Generate the facilitator PDF for the mock Small Web App
node utils_generatePdf/index.js \
  -b mock_SmallWebApp/build.yml \
  -f mock_SmallWebApp/content/facilitator
```

### How It Works

1. Reads the `build.yml` to extract title, subtitle, version, and variables
2. Generates a title page with the document metadata
3. Iterates through the content folder, reading Markdown files in order
4. Derives section titles from filenames (strips numeric prefix, replaces dashes with spaces)
5. Concatenates all content into a single Markdown document
6. Converts Markdown to HTML using Showdown (GitHub flavor)
7. Wraps the HTML with a stylesheet (`styles/default.css` — Open Sans font, Microsoft-blue headings, page breaks per section)
8. Renders to PDF via Puppeteer (Letter format, 1" top/bottom and 0.5" left/right margins)

### Note on Variable Substitution

The `index.js` PDF generator handles the Markdown-to-PDF conversion but does **not** perform the `{{placeholder}}` variable substitution itself. In the original Azure DevOps pipeline, variable injection was handled as a separate build step before PDF generation. To produce fully resolved PDFs locally, you would need to pre-process the Markdown files to replace `{{placeholders}}` with values from `build.yml` before running the PDF generator.

## Included Content

### adsc_FSI_CloudMigration
**Contoso Insurance — Cloud Migration and Modernization** (v1.0.7)

A financial services scenario covering migration of on-premises infrastructure to Azure while maintaining PCI, HIPAA, and GDPR compliance. Composes three modules: Claims Management, Help Desk, and Custom Branded Portals.

Tags: `FSI`

### mod_ClaimsManagement
**Claims Management** (v1.0.3)

Explores approaches for moving a legacy .NET claims application to the cloud, introducing AI via Cognitive Services, Bing APIs, Bot Service, and API Management.

Tags: `Web Application`, `.NET Framework`, `Cognitive Services`, `Machine Learning`, `Bing API`, `Bot Service`, `SQL Server`, `API Management`

### mod_HelpDesk
**Help Desk** (v1.0.3)

Explores Azure Automation for application lifecycle management, Cognitive Services for sentiment analysis, and Bing API for voice recognition in a LAMP-based help desk application.

Tags: `Web Application`, `LAMP`, `Cognitive Services`, `Bing API`, `Bot Service`, `Logic Apps`, `Azure Automation`

### mod_CustomBrandedPortals
**Custom-Branded Portals** (v1.0.6)

Examines leveraging Azure DevOps and containerization to implement continuous delivery of microservices for MEAN-stack partner portal sites.

Tags: `Web Application`, `LAMP`, `Cognitive Services`, `Bing API`, `Bot Service`, `Logic Apps`, `Azure Automation`

### mock_SmallWebApp
**Small Web Application — ADS Challenge Mock Discovery** (v1.0.1)

A standalone mock discovery session demonstrating how to conduct an ADS. Includes Visio architecture diagrams and suggested solution artifacts.

Tags: `web app`, `.net`, `iaas`, `firewall`, `storage`

### adsc_Starter / mod_Starter
Starter templates for creating new scenarios and modules respectively. Include the full directory structure, sample `build.yml` configuration, and placeholder content files.

## License

Open sourced under MIT.
