## Overview
{{company.long}} manages insurance claims and new sales opportunities through a custom-built application. Mobile agents log in periodically each day to the web application from their mobile devices and retrieve the list of potential or current customers they are responsible for visiting. The agents communicate directly with the individual to schedule a time and location for a visit. During that visit, the agents collect information and input it into the data collection website. The sensitive information collected always includes Personally Identifiable Information ("PII") and may include Protected Health Information ("PHI"). This data is sent over the public Internet securely over Transport Layer Security (TLS / SSL).

{{company.short}} has regional corporate offices located all over the world.  The mobile agents are based out of and managed remotely through these regional offices.  Additionally, claims support staff work on-site at larger offices to support the region in which the office is located along with smaller neighboring regions.

For all insured customers within the region(s) they support, the staff process incoming claims (which sometimes requires scrubbing) through the claims web application. If necessary, the staff member will create a work order and assign it to a mobile agent in the customer's region. Finally, claims support staff process completed work orders and submit results through the claims web application, requiring another transfer of sensitive data.

## Current architecture
The claims management system is one of the most critical systems at {{company.long}} It was originally architected when the company was much smaller, but, with the exception of some responsive design, has received very little attention in terms of innovation even though {{company.short}} has experienced massive growth. The web application currently runs on Windows Server 2008 with a separate SQL Server 2008 R2 backend. The application team that supports it would ultimately like to rearchitect the system for better scalability and to take advantage of new innovations in claims management. The team feels cloud technologies may be a good fit for this type of application but they lack the experience, expertise, and time to rebuild the application right now.

The application is highly complex and is leveraged by various parts of the business with many upstream and downstream dependencies, some of which are Linux systems. Unfortunately, the development team has communicated that there are many other dependencies on the application, but they do not have any real visibility as to what these are. The team also noted that they are storing artifacts in the database, including large files.

The {{cio.title}} of {{company.long}}, {{cio.name.first}} {{cio.name.last}}, stated, "We are preparing for Windows and SQL Server 2008/R2 end of support and would like to better understand our options for upgrade and migration."

## Claims submission
Customers submit claims using either an additional web application, fax, email, or by speaking directly with a live agent. In order to submit a claim or request assistance, the customer must know the policy number and the contact information of the primary insured.

A claim typically includes the following information:

- Information about the insured (contact information, policy number, etc.)
- Geospatial information (datetime stamp, location, etc.)
- Freeform text describing the claim (details of what happened, what was affected, the conditions in which it occurred, etc.)
- Photographs that support the claim (photos of the insured object before the event, photos of the damage or stolen items, etc.)

At some point in the past, the development team deployed a small web application in Azure as a Proof of Concept for submitting claims. The web application uses a hybrid connection for connecting to an on-premises SQL database for claims storage. Unfortunately, this application was promoted to and is currently used in production, but has not undergone any regulatory compliance testing.

## Claims processing
Currently, {{company.short}} has a very tedious process for managing and processing claims. This process involves an extensive amount of human interaction and, therefore, clerical errors are imminent. The manual nature of the process, including the relatively high amount of issues that arise from data introduced by human entry alone, adds unnecessary costs to the company. These costs are realized in the inputting and the processing of the claim. {{company.short}} is seeking help as they search for a better way to process claims.

When an agent (an employee or contractor of {{company.short}}) is processing a claim, there are multiple challenges, including the time it takes for an agent to read through and process the content submitted with each claim, as well as the difficulty they have in finding particular claim artifacts when returning to a claim. While each claim is stored in a database, the details about the claim, including the freeform text details and supporting photos, are stored as opaque attachments that are not searchable &mdash; meaning agents typically pull up the claim by the claim number or the insured's contact information and then must manually read through the attachments. 

## Providing proof of insurance
{{company.long}} is required by various U.S. State Departments of Insurance to provide proof of automobile insurance coverage for insureds. Many states require proof of coverage before they will issue drivers' licenses and vehicle registrations, and {{company.short}}'s manual process for providing this information is error-prone and results in frequent delays for their customers. This delay is a common reason for customer complaints.

{{company.short}} is interested in exploring options for automating and improving this process along with planning for future changes or expansion. They would like a pilot using one or more states demonstrating how this problem can be solved using cloud technologies. They have mentioned several possible options, including creating APIs that allow customers to request a copy of their coverage documents electronically, and leveraging APIs offered by many states that enable providers to securely transmit this information directly to the state.

## Process improvements
{{company.short}} is looking to build a next-generation platform for its insurance products and has identified claims processing as the first area in which they would like to focus their efforts. Their existing solution isn't as powerful as it needs to be and, as already stated, is _very_ time-consuming. {{company.short}} would like to build a pilot atop of a _PCI-compliant_ version of their current claims submission solution to experiment with various tools in Azure for improving and optimizing operations around claims submission and processing.

Ideally, {{company.short}} would like to be able to accomplish the following with the proposed solution:

- Automatic classification of the claim as either home or auto.
- Text summarization to automatically provide a one- or two-sentence summary of the freeform text provided by the customer.
- Sentiment analysis of customer's comments and text.
- Create captions, tags, and text extraction from customer-uploaded images.
- Better capabilities for searching across all claim data, including but not limited to captions, tags, and text extraction from customer-uploaded images to more easily locate a claim or similar claims.
- Submit and query claims using bots.
- Perform predictive analytics based on various factors (season, weather conditions, location, demographics, etc.).
