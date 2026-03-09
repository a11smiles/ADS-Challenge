## Bill Drake, Director of IT
Bill Drake, as the Director of Information Technology, oversees all fundamental, technical decisions for Tail Spin Toys.  Bill joined Tail Spin 2 years ago and, reporting to the VP of Technology, must ensure that all decisions align to VP's future vision.  As part of the executive vision to be out of the data center within the next three years, Bill has been tasked with creating and managing the transition strategy and providing regular reports of the progress. 

Bill and his team will govern Tail Spin's Azure environment and associated subscriptions, therefore, all systems and supported applications must be coordinated through Bill's office.

### Concerns
* How to manage the Azure environment and subscriptions. Is there a recommended approaching to setting up subscriptions?

### FAQ
* **Are there any cost restrictions?**  
  No, not at this time. This first application is somewhat of a POC for a production workload.


## John Adams, Manager of Infrastructure
John Adams, who was one of Bill's first hires, has been with Tail Spin for just under 2 years and manages all the daily operations in the data center.  John's team is responsible for provisioning all resources and ensuring their proper connectivity and security.  When John first joined the company, the technical footprint's lacked any real organization and infrastructure governance was close to non-existent.  Since then, John has worked tirelessly to introduce procedures for provisioning resources and any associated, ongoing management of those resources, as required.

From time to time, systems require updates and patches.  In order to apply these updates, John's team must coordinate downtime with the various "owners" of the virtual machine instances.  This is a very tedious process as it requires proper approval from multiple individuals in order to realize and minimize the scope of impact to the business.

### Concerns
* Best practices for governance in Azure. 
* Is there a "best practices" for naming resources in Azure? 
* How are updates applied to VMs in the cloud? How are updates applied to the underlying infrastructure in cloud?
* If Tail Spin goes to PaaS, how does Microsoft apply updates?
* In all three update scenarios (OS in VMs, underlying infrastructure, PaaS), how does Tail Spin minimize downtimes?
* Load balancing in Azure.
* Monitoring resources in Azure.
* Basic security (firewalls, etc.) in Azure.
* Logging in Azure and consuming logs with SIEM tool.

### FAQ
* **Is Tail Spin currently licensed under SA?**  
  Yes.
* **What SIEM tool is Tail Spin currently using?**  
  Splunk.
* **Is there currently a scheduled downtime window for applying updates?**  
  Yes, Sunday's at 3:00pm (15:00).
* **How does Tail Spin currently apply updates?**  
  System Center Configuration Manager (SCCM).


## Peter Stott, Application Architect
Peter is a Senior Application Architect and Team Lead for Tail Spin Toys.  Peter, starting as a mid-level developer and promoted many times since, has been with Tail Spin for more than 15 years.  He has seen the company grow across many different landscapes - sales and marketing reach, number of employees, and technology - and, being as such, Peter has a great depth of knowledge in regards to past business and technical challenges.  Peter has witnessed the company make seemingly impulsive decisions like this before that have failed miserably.  Therefore, Peter is very skeptical of this migration and is very adverse to reprioritizing commitments of a team that is already over-allocated.

Peter's team owns all development for the partner portal, which started approximately 3 years ago.  Peter works directly with the business and project managers for determining the future road map of the application based on a compilation of various needs and gap analyses. For the migration of the partner portal, Peter must align with Bill's team for provisioning the proper resources.

### Concerns
* The simplicity in moving the application and supporting database to an Azure environment. (e.g. How much rearchitecting would be required to immediately move the application to Azure?)
* It currently could take up to 2 weeks for a new machine to be built by John's team.  Is there a way in Azure to commission new environment quicker? 
* The process for deploying and testing the application in Azure.
* Application performance and complexity.

### FAQ
* **What framework(s) is the application built on?**  
  The WFE is a SPA using the Visual Studio Angular 2.0 template.  The middle tier is using WebAPI for frontend connectivity and Entity Framework 6.0 for the ORM.
* **Where is the code stored?**  
  TFS 2012
* **Is the application using an "installable" packages (e.g. msi, exe, etc.)?**  
  No. All libraries are custom-built and deployed with the application.
* **What is the process and how often is the application currently deployed?**  
  Manually, through SFTP. Unless there's a critical fix - which happens _very seldom_ - a deployment takes place once every 3 months.  A _offline page_ is uploaded to inform partners that the site is currently offline due to updates.
* **How large is the database?**  
  Less than 1GB. The largest piece of the data are the images.
* **How large is the shared images folder?**  
  Over the past 3 years, the content has grown to approximately 25GB.
* **Does the database contain columns of type _FILETYPE_?**  
  No.
