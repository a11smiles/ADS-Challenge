{{company.long}} leases two data centers&mdash;one in the eastern region of the United States and the second in the western region.  The data center in the eastern region is the primary. The primary data center houses all machines for production workloads.  The secondary data center provides a co-located backup of production workloads and data.  

There is no automatic failover configured if the primary data center should fail.  Any routing involved in a failover situation would be manual and very tedious.  {{company.short}} has never fully tested the feasibility of a failover situation, and they hope they never have to.  {{company.short}}'s current disaster recovery model is "Hope-and-Prayer".

While some of {{company.short}}'s customers reside in other countries, all products and services are US-based and, with the exception of life insurance which is, technically, available worldwide, insurance coverage  is for items (e.g. home, auto, boat, etc.) geographically located in the United States.

**Additional notes:**
- Virtual machines and data are backed up to the secondary data center via Veeam.

- The recovery time objective ("RTO") is less than one hour during the week, within 12 hours for the weekend as sales offices are only open during the week and there's limited customer service on the weekend.

- The recovery point objective ("RPO") is 24 hours for most systems due to the database transaction logs that are available.

- Maintenance and deployments are conducted by the operations team every Sunday afternoon between the hours of 4 PM and 6 PM EST.

- Because of the narrow time window and the number of customers, new versions of software from the development team are published to production environments on a very infrequent basis. A production release requires the time of all operations team members.

- Operationally, {{company.short}} would like to see an up-time across all systems of 99.99%.

- {{company.short}} has three years left on their datacenter leases and would like to be completely in the cloud by then. Otherwise, {{company.short}} would be required to sign another 10-year lease.

- {{company.short}} has Software Assurance ("SA").


{{mod_content}} 


## Data and data warehouse
{{company.short}} has grown tremendously over the past decade.  When {{company.short}} first started, they commissioned a SQL Server 2008 Standard Edition.  They have since upgraded it to R2, but kept a Standard Edition license to keep costs low. Additionally, {{company.short}} lacks a real database administrator, so they didn't feel as if they could really take advantage of the enterprise features.  Besides, {{company.short}} wasn't entirely certain that the features would be configured correctly. Therefore, {{company.short}} decided that the standard edition of SQL Server 2008 R2 would suffice.

The outage last year was a huge impact to the business that required multiple members of the operations and development teams for resolution. After many trial-and-error attempts, the teams were able to identify certain resources on the SAN that could be removed to free up additional space. The teams realize that this is only a temporary solution and the operations team is not excited about investing in more hardware if the long-term strategy is to move to the cloud.

The overall size of the data warehouse is 986 GB, containing pre-aggregated data and source data that is important for reporting purposes from all the various data sources. It contains no images or any other blobs.

**Additional notes:**
- Participants should design a strategy that meets short-term and long-term goals for data.  This does not have to, but may include in-place upgrades, hybrid use benefits, etc.

- Participants should be aware of the SQL and data requirements of the various modules.

- Demos should not include moving a database from on-premises to the cloud. Instead, participants should focus on key business objectives like encryption. A valid demonstration would be enabling row-level encryption on a previously-unencrypted database.

## Security and compliance
{{company.short}} just recently failed their last audit due to regulation changes and received some small fines.  {{company.short}} has 12 months to re-comply or will be assessed some extremely large fines, plus undergo additional audits resulting in potentially massive losses of business and revenue.  Additionally, {{company.small}} must be GDPR-compliant by 2020.

{{company.short}} would occasionally like to conduct penetration tests.  {{company.short}} would like to know how what works in Azure and the process for doing so.

{{company.short}} would like to find more research on Azure's certifications. {{ciso.name.first}} and {{cio.name.first}} need to make sure that all environments remain compliant, and would like to have access to reports that verify {{company.short}}'s on-going compliance.

**Additional notes:**
- Participants will often attempt to introduce PaaS services that do not meet all of {{company.short}}'s compliance requirements.  For example, some services may be SOC 1-compliant, but not SOC 2.  Facilitators may need to challenge their proposed solutions.

- Participants should be questioned on Microsoft's responsibility regarding compliance. They may refer to "shared responsibility." Facilitators should dig deeper and challenge the meaning of shared responsibility and how that applies to both Microsoft and {{company.short}}, ensuring participants understand requirements.