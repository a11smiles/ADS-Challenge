## Introduction
Tail Spin Toys ("Tail Spin") is a renowned manufacturer of wooden toys.  Tail Spin, who does not sell its toys direct to a consumer or retail store, utilizes its well-established distribution network of partners to place toys on the shelves of retails stores.  Without its active partner network, retail stores would be unable to restock Tail Spin's toys.

Tail Spin's leadership returned from Microsoft's Executive Briefing Center two months ago and, last week, signed a $4.5M commit over the next three years to be completely out of their data center.

While Tail Spin is interested in moving to the cloud, they would like to start with a small workload before decommissioning massive amounts of machines.  Tail Spin has reached out to their Microsoft account team to discuss moving their partner portal to Azure.  The account team has invited Tail Spin to participate in an ADS to allow the technical team to better assess their current situation and provide some solutions that would best accommodate their needs.  

The account team has conducted an informal, initial discovery of Tail Spin's technical landscape and cloud requirements.  The following is the result of that discovery.

## Initial Discovery
Tail Spin is currently hosting a multi-tiered web application to allow their partners to place orders, check order statuses and manage other aspects of their account.  Tail Spin is seeking to increase operational efficiency and reduce management overhead by moving the application to the cloud.

The web application is currently running on six Windows 2012 virtual machines across two zones.  The DMZ contains three load-balanced machines hosting the web frontend ("WFE").  The WFE communicates through a secondary firewall to the application tier via APIs.  The application tier, itself, is comprised of an additional three load-balanced machines.  These virtual machines are also running Windows Server 2012.

In addition to the application tier, the secondary firewall protects a shared network folder and a SQL Server 2008 R2 cluster.  The shared network folder has a couple of purposes.  First, it is used for serving product images to the web application through the APIs.  Second, the folder stores images submitted by partners via the portal.  These images could vary from happy customers pictured with the products (e.g. to be used by marketing for social media, etc.) or images of a damaged delivery in order to generate a Return Merchandise Authorization (RMA).
 
Besides high-availability, the purpose for load-balancing the servers is to handle load during peak times and/or seasons.  Much of the time, not all machines are used, but they are maintained throughout the year in order to reduce the maintenance involved with "spinning up" a new instance, applying patches and deploying the application.  Unfortunately, during the most demanding of peak times, the six machines are taxed very heavily.  However, due to costs, space and associated maintenance, the six machines provide "acceptable performance" to the business and the frustration expressed by the partners seems to be at a manageable level.

Tail Spin has shared an architecture diagram with the account team.  That diagram is included in the accompanying file ("On-Prem_Architecture.pdf").

## Customer Asks
* What's involved with moving an application like this to the cloud?  What's needed from Tail Spin?
* Can the application be moved to the cloud "as-is" with very _minimal_ architectural changes?
* Currently the dual firewalls protect sensitive PII in the SQL server instance.  How can data be protected in the cloud?
* Occasionally, Tail Spin experiences DDoS attacks.  Tail Spin would like to understand how Azure can help protect against these attacks by moving their workloads to the cloud.
* During the ADS, Tail Spin would like to see a whiteboard of a proposed cloud architecture while introducing minimum changes to the codebase.  
* Additionally, Tail Spin would like to see some recommendations for increasing performance and reducing costs in the future.