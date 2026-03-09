{{company.long}} is an established financial firm that services customers worldwide. Its products include accident and health insurance, life insurance, travel, home, and auto coverage.

{{company.short}} currently operates two small data centers, both located in the United States, that service their customers worldwide.  One data center functions as the primary, operational facility, whereas the other exists in a cold/warm state for manual failover. The operational data center houses all applications and company data for {{company.short}}'s worldwide business.

{{company.short}} does not have a complete, company-wide inventory of the number of servers and applications running on legacy software. Many of the systems are undocumented and not well understood by IT staff. The environments across the data center are very diversified with various versions of both Windows Server and Linux distributions.  A large number of these servers are hosting critical legacy web and line of business (LOB) applications. {{company.short}} wants to understand their current workloads and they would like to take advantage of the cloud if and where appropriate.

The sections that follow provide greater details about the specific areas in which they would like to focus their cloud migration efforts.

{{mod_content}} 

## Data and data warehouse

While getting the most out of an Azure investment to minimize any administrative overhead, the operations team would like a long-term plan to take advantage of the new advancements in SQL Server.

{{company.short}} currently has a Microsoft SQL Server 2008 R2 Standard Edition data warehouse.

{{company.short}} had a significant outage last year because one of their audit tables ran out of space.  The issue took several hours to resolve while the operations team scrambled to make space on an already overloaded Storage Area Network (SAN). {{company.short}} would like a full briefing on how to monitor that situation, so it doesn't happen again, and possible remedies in case it does. They would also like high-availability to be built into the project plan and are wondering what additional fees that would incur.

{{cio.name.first}} is looking to decrease software license fees, take advantage of a modern data warehouse, and provide a strong vision of availability for the future that will handle their momentous growth. {{company.short}}'s data warehouse has slowed down as the data has increased. On one hand, this is because the data warehouse SQL Server has become very popular, but they still consider this to be a negative. They are concerned about the upgrade path because of all the dependencies on the data warehouse in their organization, including multiple applications which read data directly from the data warehouse. {{cio.name.first}} has seen SQL Server make tremendous gains in features over the last several versions, particularly in business intelligence, and is curious to see if any of these new features can alleviate some of their pain points. 

{{cio.name.first}} is considering the public cloud to increase their agility and give them a competitive advantage. But, as a heavily regulated financial services company, {{cio.name.first}} is very concerned about security, compliance, and privacy.  {{company.short}} is exploring Azure and is wondering if they can make a direct migration to a cloud database or if they must stay on-premises because of their requirements. 

{{ciso.name.first}} {{ciso.name.last}}, the {{ciso.title}} of {{company.long}}, has said that they recently failed an audit due, in part, to their data warehouse not encrypting data at rest. {{ciso.name.first}} realizes they need to upgrade to Azure SQL Database or SQL Server Enterprise Edition and would like to include an upgrade in the solution design.

## Security and compliance

{{company.short}}, with their co-located data centers in the United States, had once achieved Service Organization Controls ("SOC") 1 and SOC 2 compliance and followed required HIPAA regulations to protect PHI. Because of new regulations, including European GDPR laws, {{company.short}} failed their most recent audit and now must re-evaluate their computing environments for compliance gaps. 

{{company.short}} has concerns about maintaining their SOC 2 certification and HIPAA compliance with respect to moving to Azure. They would like to specifically address concerns about regional issues of data sovereignty for sensitive data within the context of the GDPR. They want to ensure that if they move to Azure, they can continue to have isolation between components. This isolation, along with any other necessary security requirements, should include their corporate website and any external-facing web apps.

{{ciso.name.first}} has heard a great deal of positive news about Azure and its progress in terms of security and compliance. {{ciso.name.first}} would like to learn more about the security features and whether they would allow data and applications to be moved away from their on-premises data center. Given a long-standing relationship with Microsoft, {{ciso.name.first}} would like to see if Azure can meet {{company.short}}'s needs.