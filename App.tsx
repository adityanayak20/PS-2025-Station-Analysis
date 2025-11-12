import React, { useState, useEffect, useMemo } from 'react';
import { InternshipData } from './types';
import Dashboard from './components/Dashboard';

const CSV_DATA = `Station ID,Sl.No,Station Name,Centre (Location),Date of announcement,Stipend (FD),Stipend (HD)
4767,1,A.T. Kearney Consulting (India) Pvt. Ltd.,Gurgaon,"November 11th, 2025",125000,0
7814,2,Afahcc Labs Pvt Ltd - AI & ML,Bengaluru,"November 11th, 2025",100000,0
7816,3,Afahcc Labs Pvt Ltd - Growth & Product,Bengaluru,"November 11th, 2025",50000,0
7815,4,Afahcc Labs Pvt Ltd - Software Engineering,Bengaluru,"November 11th, 2025",75000,0
7168,5,Agam Capital,Mumbai,"November 11th, 2025",160000,0
7840,6,Agricultural Catalyst Private Limited,Bengaluru,"November 11th, 2025",20000,20000
8106,7,AKMV Consultants Pvt.Ltd,Gurgaon,"November 11th, 2025",10000,0
6209,8,Allegro Micro Systems,Pune,"November 11th, 2025",50000,0
5831,9,AlmaConnect,Gurgaon,"November 11th, 2025",12000,0
7770,10,AlphaGrep Securities Pvt Ltd,Mumbai,"November 11th, 2025",200000,0
5197,11,AlphaSense - AI Engineer intern,Bengaluru,"November 11th, 2025",125000,125000
6302,12,Amazon Applied Scientist,Bengaluru,"November 11th, 2025",120000,120000
6300,13,Amazon SDE,Bengaluru,"November 11th, 2025",110000,110000
7924,14,Amazon Solution Architect Role,Bengaluru,"November 11th, 2025",110000,110000
7357,15,"AMD India Pvt Ltd, Bengaluru/Hyderabad",Bengaluru/Hyderabad,"November 11th, 2025",40000,50000
7956,16,Americana Foods Consumer Packaged Goods business - Data Science and Analytics,Dubai,"November 11th, 2025",47000,0
7952,17,Americana Foods Consumer Packaged Goods business - Full-stack software development,Dubai,"November 11th, 2025",47000,0
8075,18,Apna Mart - AI Engineer (Backend),Bengaluru,"November 11th, 2025",35000,0
8076,19,Apna Mart - Product/Data Analyst,Bengaluru,"November 11th, 2025",35000,0
7786,20,Apple - Product Safety Intern,Bengaluru,"November 11th, 2025",105000,0
7766,21,Apple SDE,Hyderabad,"November 11th, 2025",105000,0
7794,22,Apple SDE -INTERN -RUST-APPLE ADS/SDE,Bengaluru,"November 11th, 2025",105000,0
6262,23,"Apple WTE, Hyderabad & Bengaluru",Hyderabad,"November 11th, 2025",105000,0
8153,24,"Apple-OPM-Product Operations, team - Bengaluru",Bengaluru,"November 11th, 2025",0,0
6261,25,"Apple-Software Development Engineering , IS&T - Hyderabad",Hyderabad,"November 11th, 2025",105000,0
8016,26,ArisInfra Solutions Limited - Product Management,Bengaluru,"November 11th, 2025",50000,0
8014,27,ArisInfra Solutions Limited - Software Development,Bengaluru,"November 11th, 2025",65000,0
4762,28,"Arista Networks India Private Limited,Bengaluru",Bengaluru,"November 11th, 2025",75000,0
5020,29,"ARM Embedded Technologies Private Limited,Bengaluru",Bengaluru,"November 11th, 2025",0,0
5282,30,"Arup India Pvt. Ltd.,Hyderabad",Hyderabad,"November 11th, 2025",0,0
6366,31,Astera Labs,Bengaluru,"November 11th, 2025",90000,90000
7939,32,astrome.co,Bengaluru,"November 11th, 2025",25000,25000
8138,33,Autocracy Machinery,Hyderabad,"November 11th, 2025",35000,35000
7927,34,"Bain Capability Network (BCN), Capabilities Commercial Excellence-Coro",Gurgaon / Bengaluru,"November 11th, 2025",0,0
7928,35,"Bain Capability Network (BCN), Data& Tech Sustainability",Gurgaon / Bengaluru,"November 11th, 2025",0,0
7930,36,"Bain Capability Network (BCN), Industry Consumer Product",Gurgaon / Bengaluru,"November 11th, 2025",0,0
7931,37,"Bain Capability Network (BCN), Industry Technology, Media & Telecom",Gurgaon / Bengaluru,"November 11th, 2025",0,0
7932,38,"Bain Capability Network (BCN), Industry, ENR",Gurgaon / Bengaluru,"November 11th, 2025",0,0
7933,39,"Bain Capability Network (BCN), Industry, Financial Services",Gurgaon / Bengaluru,"November 11th, 2025",0,0
7934,40,"Bain Capability Network (BCN), PEG",Gurgaon / Bengaluru,"November 11th, 2025",0,0
7771,41,Baker Hughes - Advanced Manufacturing,Bengaluru,"November 11th, 2025",45000,0
7768,42,Baker Hughes - Chemical Engineering/ Technology,Bengaluru,"November 11th, 2025",45000,0
7769,43,Baker Hughes - Digital (Comp Science/Data Science/AI/ML),Bengaluru,"November 11th, 2025",45000,0
7774,44,Baker Hughes - Instrumentation/ Controls/Electrical Engineering,Hyderabad,"November 11th, 2025",45000,0
7772,45,Baker Hughes - Material Science,Bengaluru,"November 11th, 2025",45000,0
7773,46,Baker Hughes - Thermal Science/Mechanical Design,Bengaluru,"November 11th, 2025",45000,0
8083,47,Binocs Labs Pvt Ltd - AI/ML,Bengaluru,"November 11th, 2025",45000,0
8085,48,Binocs Labs Pvt Ltd - Business Analyst- Founders Office,Bengaluru,"November 11th, 2025",30000,0
8086,49,Binocs Labs Pvt Ltd - Due Diligence - Equity Research,Bengaluru,"November 11th, 2025",45000,0
8084,50,Binocs Labs Pvt Ltd - SDE,Bengaluru,"November 11th, 2025",45000,0
5162,51,"Biocon Biologics Limited,Bengaluru",Bengaluru,"November 11th, 2025",0,0
4736,52,BlackRock Services  - QAE,Gurgaon,"November 11th, 2025",75000,0
6412,53,BlackRock Services - Financial Engineering – BIS,Mumbai,"November 11th, 2025",75000,0
6318,54,"BlackRock Services - Quant Modelling, AFE",Gurgaon,"November 11th, 2025",75000,0
7788,55,BlackRock Services - Quant Research – BIS,Gurgaon,"November 11th, 2025",75000,0
7800,56,Bluno Technologies Private Limited - Product & Analytics,Bengaluru,"November 11th, 2025",50000,0
7802,57,Bluno Technologies Private Limited - Software Development,Bengaluru,"November 11th, 2025",50000,0
8113,58,BMW Group India,Gurgaon,"November 11th, 2025",50000,50000
6389,59,Bread Financial - Model Dev,Bengaluru,"November 11th, 2025",50000,0
7354,60,Bread Financial - Model Validation,Bengaluru,"November 11th, 2025",50000,0
7958,61,Bridgehorn (SmithMaven Technologies Private Limited) - Business Analyst and Data Engineer,Hyderabad,"November 11th, 2025",30000,0
7953,62,Bridgehorn (SmithMaven Technologies Private Limited) - Data Scientist,Hyderabad,"November 11th, 2025",30000,0
7825,63,Campus Fund (Sach Advisors Pvt. Ltd.),Bengaluru,"November 11th, 2025",30000,0
6184,64,Capital One,Bengaluru,"November 11th, 2025",100000,0
4968,65,"Carbon Reduction Capital, LLC , Mumbai",Mumbai,"November 11th, 2025",100000,0
7837,66,"Carrier Technologies India Limited - AIML, Analytics",Hyderabad,"November 11th, 2025",50000,50000
7835,67,Carrier Technologies India Limited - Electrical COE,Hyderabad,"November 11th, 2025",50000,50000
7839,68,Carrier Technologies India Limited - MBD,Hyderabad,"November 11th, 2025",50000,50000
7836,69,Carrier Technologies India Limited - Software COE,Hyderabad,"November 11th, 2025",50000,50000
5734,70,CBX1 India Pvt Ltd,Bengaluru,"November 11th, 2025",175000,0
7853,71,"CDPG Program Unit, Indian Institute of Science(IISc) - Data Science",Bengaluru,"November 11th, 2025",30000,0
7854,72,"CDPG Program Unit, Indian Institute of Science(IISc) - Security",Bengaluru,"November 11th, 2025",30000,0
8030,73,"CEG Limited, Jaipur/Mumbai",Jaipur/Mumbai,"November 11th, 2025",0,15000
7876,74,Cengrs Geotechnica Pvt. Ltd,Noida,"November 11th, 2025",10000,0
7993,75,Ceremorphic Technologies Pvt Ltd - Analog,Hyderabad,"November 11th, 2025",30000,0
7994,76,Ceremorphic Technologies Pvt Ltd - Digital Design,Hyderabad,"November 11th, 2025",30000,0
7995,77,Ceremorphic Technologies Pvt Ltd - Embedded systems,Hyderabad,"November 11th, 2025",30000,0
7996,78,Ceremorphic Technologies Pvt Ltd - ML & DL,Hyderabad,"November 11th, 2025",30000,0
5216,79,"Cisco Systems (India) Pvt. Ltd - Software Engineering,Bengaluru",Bengaluru,"November 11th, 2025",0,0
8157,80,Cityflo - Engineering,Mumbai,"November 11th, 2025",75000,0
8158,81,Cityflo - Product (UI/UX),Mumbai,"November 11th, 2025",60000,0
7959,82,ClearView Healthcare Partners,Gurgaon,"November 11th, 2025",0,50000
7249,83,Cloudcraftz Solutions Pvt Limited,Kolkata,"November 11th, 2025",75000,0
6317,84,CloudFiles Technologies Inc- IT,Bengaluru,"November 11th, 2025",75000,75000
4999,85,CloudFiles Technologies Inc- NON IT,Bengaluru,"November 11th, 2025",75000,75000
8052,86,CloudJune (OPC) PVT Ltd - Hyderabad,Hyderabad,"November 11th, 2025",20000,0
6306,87,Clueso,Bengaluru,"November 11th, 2025",75000,0
7966,88,Cockroach Labs,Bengaluru,"November 11th, 2025",0,0
7812,89,Cohortia Al,Hyderabad,"November 11th, 2025",75000,75000
6192,90,Commvault Systems (India) Private Limited,Bengaluru,"November 11th, 2025",50000,0
4686,91,Confluent India Pvt Ltd - Bengaluru,Bengaluru,"November 11th, 2025",110000,0
8136,92,ContraVault AI,Bengaluru,"November 11th, 2025",60000,0
7813,93,Coreworks Inc,Bengaluru,"November 11th, 2025",100000,100000
6320,94,CRED (Dreamplug technologies private limited),Bengaluru,"November 11th, 2025",90000,0
7842,95,Credit Saison -  Data analyst,Bengaluru,"November 11th, 2025",50000,0
7843,96,Credit Saison -  Data Science,Bengaluru,"November 11th, 2025",50000,0
7845,97,Credit Saison -  Engineering,Bengaluru,"November 11th, 2025",50000,0
7847,98,Credit Saison -  ML/Data Engineering,Bengaluru,"November 11th, 2025",50000,0
7844,99,Credit Saison - Consumer Risk,Bengaluru,"November 11th, 2025",50000,0
8114,100,Critical Path Technologies Private Limited (SalarySe) -Product,Gurgaon,"November 11th, 2025",61000,61000
8117,101,Critical Path Technologies Private Limited (SalarySe) -Technology,Gurgaon,"November 11th, 2025",71000,0
7793,102,CSIR- IIP - Indian Institute of Petroleum - . Electrical and Electronics,Dehradun,"November 11th, 2025",0,0
7791,103,CSIR- IIP - Indian Institute of Petroleum - Chemical,Dehradun,"November 11th, 2025",0,0
7792,104,CSIR- IIP - Indian Institute of Petroleum - Mechanical,Dehradun,"November 11th, 2025",0,0
8051,105,CSIR- National Centre for Biological Sciences (NCBS),Bengaluru,"November 11th, 2025",0,0
8079,106,CtrlB (DevZero Internet Technlogies Pvt. Ltd.) - Backend Engineer,Bengaluru,"November 11th, 2025",100000,0
8080,107,CtrlB (DevZero Internet Technlogies Pvt. Ltd.) - Frontend Engineer,Bengaluru,"November 11th, 2025",80000,0
8019,108,"CultureVo, Inc - AI Engineer","Delaware, USA","November 11th, 2025",10000,0
8018,109,"CultureVo, Inc - Backend Developer","Delaware, USA","November 11th, 2025",10000,0
8020,110,"CultureVo, Inc - Frontend Developer","Delaware, USA","November 11th, 2025",10000,0
8017,111,"CultureVo, Inc - Full Stack Developer","Delaware, USA","November 11th, 2025",10000,0
7967,112,Cyient Semiconductor,Hyderabad,"November 11th, 2025",50000,0
8061,113,CynLr (Vyuti Systems Pvt Ltd),Bengaluru,"November 11th, 2025",30000,0
4893,114,"D. E. Shaw India Private Limited - Project 1,Hyderabad",Hyderabad,"November 11th, 2025",200000,200000
4894,115,"D. E. Shaw India Private Limited - Project 2,Hyderabad",Hyderabad,"November 11th, 2025",200000,200000
7871,116,Datazip Solutions India Private Limited - Product,Bengaluru,"November 11th, 2025",40000,0
7872,117,Datazip Solutions India Private Limited - SD (Backend),Bengaluru,"November 11th, 2025",45000,0
7851,118,DeepDrishti Pvt Solutions Ltd- Cloud Systems,Hyderabad,"November 11th, 2025",30000,30000
7850,119,DeepDrishti Pvt Solutions Ltd- Solar Energy,Hyderabad,"November 11th, 2025",30000,30000
5514,120,"Delightful Gourmet Private Limited, Licious",Bengaluru,"November 11th, 2025",40000,0
7964,121,Dentsu Global Services - Buss Ops,Mumbai / Bengaluru,"November 11th, 2025",30000,30000
7963,122,Dentsu Global Services -Resource Management,Mumbai / Bengaluru,"November 11th, 2025",30000,30000
7898,123,Development Consultants Pvt. Ltd. (DCPL) - Civil & Structural,Navi Mumbai,"November 11th, 2025",0,0
5848,124,Development Consultants Pvt. Ltd. (DCPL) - Kolkata,Kolkata,"November 11th, 2025",0,12500
7906,125,Development Consultants Pvt. Ltd. (DCPL) - Mechanical,Navi Mumbai,"November 11th, 2025",0,0
4945,126,"Divgi Torq Transfer Systems Ltd. Shirwal,Pune - Satara",Satara,"November 11th, 2025",15500,0
4760,127,"Divgi TorqTransfer Systems Pvt. Ltd. - Bhosari,Pune",Pune,"November 11th, 2025","15500,0","15500"
5598,128,"Divgi TorqTransfer Systems Pvt. Ltd. Sirsi, Karnataka - Sirsi",Sirsi,"November 11th, 2025","15500","15500"
5184,129,Dr Reddy’s Laboratories,Hyderabad,"November 11th, 2025",40000,0
7831,130,E6data Computing Pvt. Ltd - Core Functions,Bengaluru,"November 11th, 2025",40000,0
7832,131,E6data Computing Pvt. Ltd - Query Optimizer,Bengaluru,"November 11th, 2025",40000,0
4863,132,E6data Computing Pvt. Ltd - Rust Query Engine,Bengaluru,"November 11th, 2025",40000,0
7833,133,E6data Computing Pvt. Ltd - Streaming Ingestion Engine,Bengaluru,"November 11th, 2025",40000,0
7982,134,EA Games - AI Platform,Hyderabad,"November 11th, 2025",50000,50000
7985,135,EA Games - Cloud Native Fullstake,Hyderabad,"November 11th, 2025",50000,50000
7983,136,EA Games - Customer Platform Enablement,Hyderabad,"November 11th, 2025",50000,50000
7984,137,EA Games - EADP,Hyderabad,"November 11th, 2025",50000,50000
7916,138,EarnIn - Analytics,Bengaluru,"November 11th, 2025",1200,0
7921,139,EarnIn - Data Infrastructure,Bengaluru,"November 11th, 2025",1200,0
7929,140,EarnIn - Machine Learning,Bengaluru,"November 11th, 2025",1200,0
7919,141,EarnIn - Platform Engineer,Bengaluru,"November 11th, 2025",1200,0
7920,142,EarnIn - Software Engineering (Backend),Bengaluru,"November 11th, 2025",1200,0
7875,143,Efficient Capital Labs,Bengaluru,"November 11th, 2025",40000,0
4836,144,"Eightfold AI India Pvt. Ltd.,Noida",Noida,"November 11th, 2025",150000,0
4809,145,"Eli Lilly,Bengaluru",Bengaluru,"November 11th, 2025",0,50000
8009,146,Enclave HK Limited,Bengaluru,"November 11th, 2025",200000,0
7708,147,Engati Technologies Private Limited - AI Agent Forward Deployed Engineer,Bengaluru,"November 11th, 2025",36000,0
8015,148,Engati Technologies Private Limited - AI Agents Development,Bengaluru,"November 11th, 2025",45000,0
7074,149,"Engati Technologies Private Limited - Performance, scalability and reliability engineering",Bengaluru,"November 11th, 2025",45000,0
7073,150,Engati Technologies Private Limited - Platform Security & Compliance Engineer,Bengaluru,"November 11th, 2025",40000,0
7986,151,Entrupy - ML - Computer Vision,Bengaluru,"November 11th, 2025",40000,0
7976,152,Epicor,Bengaluru,"November 11th, 2025",0,0
7236,153,Ericsson R and D,Bengaluru,"November 11th, 2025",60000,0
5818,154,Es Magico Experiences Pvt Ltd - AI Intern,Mumbai,"November 11th, 2025",25000,0
4887,155,Es Magico Experiences Pvt Ltd - Growth Intern,Mumbai,"November 11th, 2025",25000,0
5817,156,Es Magico Experiences Pvt Ltd - PM Intern,Mumbai,"November 11th, 2025",25000,0
5755,157,eShipz.com (LogIQ Labs Pvt. Ltd) - AI/ML Engineering,Bengaluru,"November 11th, 2025",12000,0
8011,158,eShipz.com (LogIQ Labs Pvt. Ltd) - Product Management,Bengaluru,"November 11th, 2025",12000,12000
8104,159,ET Money,Gurgaon,"November 11th, 2025",60000,0
7553,160,Eternal Limited,Gurgaon,"November 11th, 2025",100000,0
8096,161,eVidyaloka Trust,Remote,"November 11th, 2025",15000,15000
7861,162,exlyapp - Frontend Developer,Gurgaon,"November 11th, 2025",25000,0
7864,163,exlyapp - UI/UX Designer,Gurgaon,"November 11th, 2025",0,25000
8129,164,FinTrust Advisors Pvt. Ltd,Thane,"November 11th, 2025",25000,0
7908,165,Fiorano Software Technologies Pvt Ltd.,Bengaluru,"November 11th, 2025",30000,0
7830,166,FirstClub,Bengaluru,"November 11th, 2025",40000,0
7880,167,Fitsol,Gurgaon,"November 11th, 2025",20000,0
7957,168,Flam,Bengaluru,"November 11th, 2025",35000,0
8094,169,Flashmonk Private Limited - AI & Platform,Bengaluru,"November 11th, 2025",80000,0
8093,170,Flashmonk Private Limited - Growth & GTM,Bengaluru,"November 11th, 2025",50000,0
4741,171,"Flipkart (Software Development),Bengaluru",Bengaluru,"November 11th, 2025",100000,0
8108,172,Flipkart Business Analyst,Bengaluru,"November 11th, 2025",50000,50000
5239,173,"Flipkart Internet Pvt Ltd - Business Development,Bengaluru",Bengaluru,"November 11th, 2025",0,0
4853,174,"Flipkart Internet Pvt Ltd - Site Reliability Engineering,Bengaluru",Bengaluru,"November 11th, 2025",100000,0
7795,175,Flipkart  - Asst Manager (Business Development) (BD),Bengaluru,"November 11th, 2025",50000,0
7796,176,Flipkart  - Asst Manager (Planning),Bengaluru,"November 11th, 2025",50000,0
7808,177,Franklin Templeton (Technology) - AI/ML for GenAI,Hyderabad,"November 11th, 2025",75000,0
7809,178,Franklin Templeton (Technology) - Data Engineering,Hyderabad,"November 11th, 2025",75000,0
7828,179,Franklin Templeton (Technology) - ML Ops Engineering,Hyderabad,"November 11th, 2025",75000,0
7811,180,Franklin Templeton (Technology) - Platform Engineering,Hyderabad,"November 11th, 2025",75000,0
7543,181,"Fuchsia Services, Inc",Texas,"November 11th, 2025",25000,25000
7798,182,Futures First Info Services (Pvt) Limited - Market analyst,Gurgaon/ Bengaluru/Hyderabad/Jaipur/Kolkata/Mumbai,"November 11th, 2025",40000,40000
7961,183,Futures First Info Services (Pvt) Limited - Quant Research,Gurgaon/ Bengaluru/Hyderabad/Jaipur/Kolkata/Mumbai,"November 11th, 2025",-,-
5997,184,GE Aerospace - Bengaluru,Bengaluru,"November 11th, 2025",0,0
7968,185,GE Healthcare,Bengaluru,"November 11th, 2025",40000,0
5523,186,"GE Vernova Advanced, Bengaluru",Bengaluru,"November 11th, 2025",0,0
8120,187,Genpact - Data Science,Genpact - Pan India Office Location,"November 11th, 2025",30000,0
8072,188,GeoIQ (Quantduo Technologies Private Limited) - Agentic AI,Bengaluru,"November 11th, 2025",25000,25000
8071,189,GeoIQ (Quantduo Technologies Private Limited) - Data Science,Bengaluru,"November 11th, 2025",25000,25000
8070,190,GeoIQ (Quantduo Technologies Private Limited) - Retail Expansion,Bengaluru,"November 11th, 2025",25000,25000
7896,191,"Global Innovation Hub Private Limited - Program Mgmt, Business Analysis",Hyderabad,"November 11th, 2025",0,35000
7894,192,"Global Innovation Hub Private Limited - UI, UX, App Development,",Hyderabad,"November 11th, 2025",35000,35000
7893,193,"Global Innovation Hub Private Limited -AI,ML, App Development,",Hyderabad,"November 11th, 2025",35000,35000
7790,194,"GMDC Science & Research Centre, GSRC, Ahmedabad",Ahmedabad,"November 11th, 2025",25000,0
5241,195,Goldman Sachs - Bengaluru,Bengaluru,"November 11th, 2025",191666,0
5593,196,Goodera  - Software Development Engineer (SDE),Bengaluru,"November 11th, 2025",125000,0
4669,197,Google India - Hardware Engineering Winter,Bengaluru,"November 11th, 2025",125000,134000
6238,198,Google India - Software Engineering Winter,Bengaluru,"November 11th, 2025",135000,140833
6457,199,GRASIM Pulp & Fiber Innovation Center,Tajoja,"November 11th, 2025",20000,0
7787,200,Graviton Research Capital- SDE,Gurgaon,"November 11th, 2025",350000,0
7829,201,Graviton Research Capital -SWE,Gurgaon,"November 11th, 2025",500000,0
7466,202,Greenlight,Bengaluru,"November 11th, 2025",100000,0
8112,203,Growthpal Technologies - Growth Product Management,Pune,"November 11th, 2025",40000,0
8111,204,Growthpal Technologies - Software Engineering,Pune,"November 11th, 2025",50000,0
8122,205,"Groww, India - Design Intern",Bengaluru,"November 11th, 2025",61000,0
7923,206,"Groww, India - SDE Backend",Bengaluru,"November 11th, 2025",61000,0
8032,207,Guardian India Operations,Chennai,"November 11th, 2025",100000,0
5761,208,Harness.io,Bengaluru,"November 11th, 2025",80000,0
7789,209,Hevo Technologies India Pvt. Ltd. - Backend,Bengaluru,"November 11th, 2025",150000,0
5256,210,Hevo Technologies India Pvt. Ltd. - Frontend,Bengaluru,"November 11th, 2025",150000,0
7799,211,Hexalog Technologies Private Limited,Gurgaon,"November 11th, 2025",50000,50000
6226,212,HSBC,Bengaluru/Kolkata,"November 11th, 2025",0,0
8012,213,"HSBC,FCDS Analyst",Bengaluru/Kolkata,"November 11th, 2025",0,0
8105,214,HSBC-Analyst Intern,Bengaluru/Kolkata,"November 11th, 2025",0,0
7962,215,Human Powered Health-Quess Corp,Hyderabad,"November 11th, 2025",0,0
7778,216,"iAnalytics LLP, a subsidiary of TF Holdings",Bengaluru,"November 11th, 2025",40000,0
7943,217,IBM - Bengaluru/Hyderabad,Bengaluru / Hyderabad,"November 11th, 2025",30000,40000
6386,218,iCIMS,Hyderabad,"November 11th, 2025",100000,0
6500,219,Ideaspring Capital Advisors LLP,Bengaluru,"November 11th, 2025",40000,0
8062,220,IDFC First Bank,Mumbai,"November 11th, 2025",0,0
6407,221,IMC India Securities Private Limited,Mumbai,"November 11th, 2025",550000,0
6210,222,Infineon- Supply Chain,Bengaluru,"November 11th, 2025",0,0
8089,223,"Infollion Research Services - Consulting, Research & Education",Gurgaon,"November 11th, 2025",40000,0
8088,224,"Infollion Research Services - Data Science, Artificial Intelligence",Gurgaon,"November 11th, 2025",40000,0
8087,225,Infollion Research Services - Interactive Industry Mapping,Gurgaon,"November 11th, 2025",40000,0
8090,226,"Infollion Research Services - Management, Product Management",Gurgaon,"November 11th, 2025",40000,0
8007,227,InfraBid Solutions Private Limited - Business & Growth,Hyderabad,"November 11th, 2025",12500,0
8008,228,InfraBid Solutions Private Limited – Full Stack Developer,Hyderabad,"November 11th, 2025",10000,0
7273,229,InMobi Technologies Pvt Ltd -  HR Analytics,Bengaluru,"November 11th, 2025",30000,0
7271,230,InMobi Technologies Pvt Ltd -  Software Engineer,Bengaluru,"November 11th, 2025",45000,0
8063,231,Insight software,PAN India,"November 11th, 2025",75000,0
8073,232,Integrated Active Monitoring Pvt Ltd,Pune,"November 11th, 2025",20000,20000
8147,233,Intelenergi Global Pvt Ltd - Analytical Research,Gurgaon,"November 11th, 2025",35000,35000
8150,234,"Intelenergi Global Pvt Ltd - IT, AI",Gurgaon,"November 11th, 2025",35000,35000
8149,235,Intelenergi Global Pvt Ltd - Power Electronics,Gurgaon,"November 11th, 2025",35000,35000
8148,236,Intelenergi Global Pvt Ltd- GTM Strategy,Gurgaon,"November 11th, 2025",35000,35000
7576,237,"Intense Media Works, LLC","R Sheridan, WY","November 11th, 2025",20000,20000
4828,238,Intuit India Product Development Center,Bengaluru,"November 11th, 2025",120000,0
5737,239,"ITC- Paperboards and Specialty Papers Division (PSPD), Bhadrachalam (BCM)",Bhadrachalam,"November 11th, 2025",30000,0
8128,240,"ITC- Paperboards and Specialty Papers Division (PSPD), Tribeni (TBN)",Kolkata,"November 11th, 2025",30000,0
7406,241,ITC- Printing and Packaging Business (PPB)- Chennai,Chennai,"November 11th, 2025",30000,0
6946,242,ITCONS E-SOLUTIONS LTD,Noida,"November 11th, 2025",150000,0
7823,243,Ittiam Systems Private Limited,Bengaluru,"November 11th, 2025",62000,0
8068,244,JioStar India Pvt. Ltd.,Bengaluru,"November 11th, 2025",100000,0
5787,245,"JPMC - CIB Research & Analytics Program, Banking",Mumbai,"November 11th, 2025",135000,0
4738,246,"JPMC - CIB Research & Analytics Program, Banking Fintech",Mumbai,"November 11th, 2025",135000,0
5679,247,"JPMC - CIB Research & Analytics Program, Markets - Sales",Mumbai,"November 11th, 2025",180000,180000
5680,248,"JPMC - CIB Research & Analytics Program, Markets - Trading and Structuring",Mumbai,"November 11th, 2025",225000,225000
4873,249,JPMC - Data Science Analyst Program,Mumbai,"November 11th, 2025",190000,190000
6234,250,"JPMC – Global R&C - CIO, Treasury & Corporate (CTC) Risk team - Credit Risk and Liquidity Risk",Mumbai,"November 11th, 2025",160000,160000
6235,251,"JPMC – Global R&C - CIO, Treasury & Corporate (CTC) Risk team - Innovation",Mumbai,"November 11th, 2025",160000,160000
4716,252,JPMC – Global R&C - Quantitative Researcher Wholesale Credit Risk Modelling,Mumbai,"November 11th, 2025",190000,190000
8137,253,Jumbotail Technologies Pvt Ltd - Category Management,Bengaluru,"November 11th, 2025",50000,0
8145,254,Jumbotail Technologies Pvt Ltd - Customer growth,Bengaluru,"November 11th, 2025",50000,0
8140,255,Jumbotail Technologies Pvt Ltd - Data Analytics,Bengaluru,"November 11th, 2025",50000,0
8141,256,Jumbotail Technologies Pvt Ltd - Retail Operations Management,Bengaluru,"November 11th, 2025",50000,0
8146,257,Jumbotail Technologies Pvt Ltd - Software Development Engineer,Bengaluru,"November 11th, 2025",50000,0
8139,258,Jumbotail Technologies Pvt Ltd - Supply chain management,Bengaluru,"November 11th, 2025",50000,0
7648,259,Kaizen Que Pvt Ltd - Software Developer,Bengaluru,"November 11th, 2025",20000,0
5856,260,Kinara AI Pvt Ltd - Hardware,Nanakramguda,"November 11th, 2025",40000,0
8064,261,Kinara AI Pvt Ltd - Software,Hyderabad,"November 11th, 2025",40000,0
6381,262,Kotak Mahindra Bank,Hyderabad,"November 11th, 2025",75000,75000
8131,263,Kotak Securities Limited,Mumbai,"November 11th, 2025",50000,0
8046,264,KPMG – Business Consulting – GBS,"Mumbai, Gurgaon","November 11th, 2025",30000,0
8047,265,KPMG – Industry 4.0 Program management,"Mumbai, Gurgaon","November 11th, 2025",30000,30000
7897,266,Leaders for India Organization,Hyderabad,"November 11th, 2025",25000,0
6893,267,Leena AI,Gurgaon,"November 11th, 2025",35000,0
7874,268,LiveRamp,Hyderabad,"November 11th, 2025",50000,0
7895,269,Locus - Software Development Engineer,Bengaluru,"November 11th, 2025",65000,0
8118,270,Locus - Growth & Marketing,Bengaluru,"November 11th, 2025",30000,0
8154,271,Lucidity,Bengaluru,"November 11th, 2025",60000,0
7775,272,Lumos Labs Inc (Lumosity India Private Limited),Bengaluru,"November 11th, 2025",70000,0
7867,273,LV Prasad Eye Institute,Hyderabad,"November 11th, 2025",20000,20000
7891,274,Maithri Aquatech R&D Pvt. Ltd,Hyderabad,"November 11th, 2025",18000,0
7879,275,Manipal Technologies Limited,Manipal,"November 11th, 2025",40000,40000
7866,276,"Marigold Park Capital Advisers, an affiliate of Bodhi Tree Systems",Mumbai,"November 11th, 2025",125000,0
8162,277,Marketpe,Hyderabad,"November 11th, 2025",-,-
6212,278,Marvell Technology,Bengaluru,"November 11th, 2025",0,0
6634,279,"MathWorks India Private Limited, Bengaluru",Bengaluru,"November 11th, 2025",0,0
6213,280,"MathWorks India Private Limited, Hyderabad",Hyderabad,"November 11th, 2025",55000,0
7841,281,Maxim AI - Applied AI,Bengaluru,"November 11th, 2025",70000,0
7849,282,Maxim AI - Founder’s Office - Marketing,Bengaluru,"November 11th, 2025",55000,0
7848,283,Maxim AI - GTM,Bengaluru,"November 11th, 2025",55000,0
7846,284,Maxim AI - Software Development,Bengaluru,"November 11th, 2025",70000,0
4642,285,"MBB Labs Private Limited (Maybank),Bengaluru",Bengaluru,"November 11th, 2025",35000,35000
6272,286,McCain Foods (India) Pvt. Ltd.,Gurgaon,"November 11th, 2025",50000,0
6185,287,MediaTek Bangalore Pvt Ltd,Bengaluru,"November 11th, 2025",0,0
5298,288,Meesho,Bengaluru,"November 11th, 2025",150000,0
5120,289,Mercedes-Benz Research & Development India Pvt. Ltd.,Bengaluru,"November 11th, 2025",45000,50000
7780,290,MerQube Inc.,Bengaluru,"November 11th, 2025",80000,0
7777,291,Mezink (Super Creator Tech Pvt Ltd) - AI Ops,Bengaluru,"November 11th, 2025",25000,0
7506,292,Mezink (Super Creator Tech Pvt Ltd) - Go-to Market,Bengaluru,"November 11th, 2025",25000,0
7776,293,Mezink (Super Creator Tech Pvt Ltd) - Operations,Bengaluru,"November 11th, 2025",30000,0
8069,294,Microchip-Microsemi,PAN India,"November 11th, 2025",0,0
7936,295,Micron Technology  - AL/ML,Hyderabad,"November 11th, 2025",0,50000
4698,296,Micron Technology -  Bengaluru,Bengaluru,"November 11th, 2025",50000,50000
7937,297,Micron Technology  - DEG Verification,Hyderabad,"November 11th, 2025",0,50000
7926,298,Micron Technology  - NVE Design Verification,Hyderabad,"November 11th, 2025",0,50000
7925,299,Micron Technology - NVE DE Firmware,Hyderabad,"November 11th, 2025",0,50000
7960,300,MIQ Digital,Bengaluru,"November 11th, 2025",0,0
7892,301,MKU,Gurgaon,"November 11th, 2025",25000,0
6206,302,Moody's Analytics,Bengaluru,"November 11th, 2025",0,0
7267,303,Morgan Stanley - IED GMG FE role,Mumbai,"November 11th, 2025",125000,0
4803,304,Morgan Stanley Advantage Services - Legal and Compliance,Mumbai,"November 11th, 2025",113000,0
5684,305,Morgan Stanley FID - Counterparty Risk role,Mumbai,"November 11th, 2025",100000,0
5687,306,Morgan Stanley FID Research roles,Mumbai,"November 11th, 2025",125000,0
7307,307,Morgan Stanley IED GMG - Counterparty Risk role,Mumbai,"November 11th, 2025",100000,0
7308,308,Morgan Stanley IED GMG – EXO Trading role.,Mumbai,"November 11th, 2025",113000,0
7309,309,Morgan Stanley IED GMG – QIS Strats role,Mumbai,"November 11th, 2025",125000,0
7310,310,Morgan Stanley IED GMG – Quantitative and Investment Strategies role.,Mumbai,"November 11th, 2025",113000,0
7266,311,Morgan Stanley Primary Market Research role,Mumbai,"November 11th, 2025",113000,0
5691,312,Morgan Stanley Research - Data Strats,Mumbai,"November 11th, 2025",125000,0
7306,313,Morgan Stanley Research role,Mumbai,"November 11th, 2025",125000,0
7313,314,Morgan Stanley Risk-Risk Analytics,Mumbai,"November 11th, 2025",113000,0
4683,315,Morningstar - Index Management and Analytics,Mumbai,"November 11th, 2025",50000,50000
7889,316,Morphing Machines Private Limited,Bengaluru,"November 11th, 2025",40000,40000
6285,317,MountTech India Ventures Pvt Ltd,New Delhi,"November 11th, 2025",15000,15000
8121,318,Mowito Automation Pvt Ltd,Bengaluru,"November 11th, 2025",60000,60000
8119,319,MSCI Services Pvt. Ltd.,Mumbai,"November 11th, 2025",60000,60000
5529,320,MSD Hyderabad Global Capabilities Center India Private Limited,Hyderabad,"November 11th, 2025",50000,0
6180,321,Myntra Designs Pvt. Ltd,Bengaluru,"November 11th, 2025",70000,0
7824,322,Myridius,Pune,"November 11th, 2025",75000,0
7810,323,Navi Technologies Limited - Analytics,Bengaluru,"November 11th, 2025",125000,0
8107,324,Navi Technologies Limited - Business Analyst,Bengaluru,"November 11th, 2025",125000,125000
7806,325,Navi Technologies Limited - Credit Strategy,Bengaluru,"November 11th, 2025",125000,0
7803,326,Navi Technologies Limited - Data Science,Bengaluru,"November 11th, 2025",150000,0
7805,327,Navi Technologies Limited - Fraud & Risk Strategy,Bengaluru,"November 11th, 2025",125000,0
7801,328,Navi Technologies Limited - Gen AI,Bengaluru,"November 11th, 2025",150000,0
7807,329,Navi Technologies Limited - InfoSec,Bengaluru,"November 11th, 2025",125000,0
7804,330,Navi Technologies Limited - Product Management,Bengaluru,"November 11th, 2025",125000,0
8054,331,Navi Technologies Limited - SDE,Bengaluru,"November 11th, 2025",150000,150000
8124,332,Navriti Technologies Pvt Ltd - Consulting,Bengaluru,"November 11th, 2025",20000,20000
8123,333,Navriti Technologies Pvt Ltd - Data Science,Bengaluru,"November 11th, 2025",20000,0
8125,334,Navriti Technologies Pvt Ltd - IT,Bengaluru,"November 11th, 2025",-,-
6515,335,NDR Warehousing,Goa,"November 11th, 2025",0,20000
5540,336,NetApp India Pvt ltd,Bengaluru,"November 11th, 2025",60000,0
4810,337,"Netradyne,Bengaluru",Bengaluru,"November 11th, 2025",0,0
7944,338,NetSkope Software India Pvt. Ltd.,Bengaluru,"November 11th, 2025",0,0
7560,339,"Nielsen - Mumbai, Bangalore, Gurgaon and Hyderabad",Gurgaon,"November 11th, 2025",50000,0
4952,340,Nomura Digital Transformation,Mumbai,"November 11th, 2025",125000,0
5179,341,Nomura Global Markets - Equity Research,Mumbai,"November 11th, 2025",175000,0
5698,342,Nomura Global Markets Analyst Internship,Mumbai,"November 11th, 2025",175000,0
5700,343,Nomura Risk Management - CEM,Mumbai,"November 11th, 2025",100000,0
5701,344,Nomura Risk Management - Credit Risk Management (CRM),Mumbai,"November 11th, 2025",100000,0
7531,345,Nomura Risk Management - Market Risk,Mumbai,"November 11th, 2025",100000,0
5059,346,Nomura Risk Management - Risk Infrastructure,Mumbai,"November 11th, 2025",100000,0
5702,347,Nomura- Risk Management - Risk Methodology Group,Mumbai,"November 11th, 2025",100000,0
6567,348,Nomura Risk Mangament - Stress Testing,Mumbai,"November 11th, 2025",100000,0
5703,349,Nomura Wholesale Strategy,Mumbai,"November 11th, 2025",175000,0
7782,350,Novartis Healthcare Pvt Limited - Compliance & Quality,Hyderabad,"November 11th, 2025",0,22000
7785,351,Novartis Healthcare Pvt Limited - Medical Safety,Hyderabad,"November 11th, 2025",22000,22000
7784,352,Novartis Healthcare Pvt Limited - Process set up,Hyderabad,"November 11th, 2025",0,22000
7781,353,Novartis Healthcare Pvt Limited - QMS,Hyderabad,"November 11th, 2025",0,22000
7783,354,Novartis Healthcare Pvt Limited - Regulations,Hyderabad,"November 11th, 2025",0,22000
7834,355,Nuevosol Energy Pvt Ltd,Hyderabad,"November 11th, 2025",35000,0
7917,356,"Nutanix, Bengaluru/Pune",Bengaluru/Pune,"November 11th, 2025",140000,0
7817,357,Nvidia Graphics - Hardware - Bengaluru/Hyderabad,Bengaluru/Hyderabad,"November 11th, 2025",80000,80000
5857,358,"NXP India Pvt Ltd, Noida",Noida,"November 11th, 2025",0,0
7989,359,Nykaa - Data Analytics - Bengaluru/ Gurgaon,Bangalore/Gurgaon,"November 11th, 2025",60000,60000
5609,360,Oceaneering International Services Ltd.,Chandigarh And Pune ,"November 11th, 2025",30000,30000
7969,361,Okta,Bengaluru,"November 11th, 2025",100000,0
7416,362,Oneirix Labs,Pune,"November 11th, 2025",20000,0
8130,363,Onfinance AI,Bengaluru,"November 11th, 2025",60000,0
7767,364,OpenGov India Pvt Ltd,Pune,"November 11th, 2025",50000,0
7938,365,Optimized Electrotech Pvt Ltd  - Control system,Bengaluru,"November 11th, 2025",55000,0
7935,366,Optimized Electrotech Pvt Ltd - AI & Computer Vision,Bengaluru,"November 11th, 2025",55000,0
5516,367,"Oracle, Bangalore",Bengaluru,"November 11th, 2025",100000,0
7870,368,Osfin.ai  - Backend Intern,Bengaluru,"November 11th, 2025",35000,0
7869,369,Osfin.ai - Frondend Intern,Bengaluru,"November 11th, 2025",35000,0
8134,370,Ozi Technologies - Category /Ops,Gurgaon,"November 11th, 2025",30000,30000
8133,371,Ozi Technologies - Founder’s Office,Gurgaon,"November 11th, 2025",30000,30000
8132,372,Ozi Technologies - Growth /Brand,Gurgaon,"November 11th, 2025",30000,30000
8135,373,Ozi Technologies - Product,Gurgaon,"November 11th, 2025",30000,30000
4777,374,"Pegasystems,Hyderabad",Hyderabad,"November 11th, 2025",0,0
8100,375,Peoplebox.ai,Bengaluru,"November 11th, 2025",25000,0
5234,376,Pfizer Healthcare India Pvt.Ltd,Chennai,"November 11th, 2025",40000,50000
5259,377,"PharmaACE,Pune",Pune,"November 11th, 2025",0,0
8031,378,PharmaSecure,New Delhi,"November 11th, 2025",30000,0
7987,379,Physicswallah,Noida,"November 11th, 2025",70000,0
7887,380,PierSight Space - Mechanism Design and Analysis Intern,Ahmedabad,"November 11th, 2025",25000,25000
6395,381,PierSight Space - RF Design,Ahmedabad,"November 11th, 2025",25000,25000
7888,382,PierSight Space - Signal Processing,Ahmedabad,"November 11th, 2025",25000,25000
5757,383,Piramal Pharma Limited,Mumbai,"November 11th, 2025",75000,0
8055,384,Pocket FM Private Limited - GEN-AI Analytics,Bengaluru,"November 11th, 2025",50000,0
8053,385,Pocket FM Private Limited - Product Analytics,Bengaluru,"November 11th, 2025",50000,0
8004,386,Posha - Deep Learning,Bengaluru,"November 11th, 2025",45000,0
8006,387,Posha - Firmware,Bengaluru,"November 11th, 2025",35000,0
8005,388,Posha - Flutter Development,Bengaluru,"November 11th, 2025",35000,0
8003,389,Posha - Software Development,Bengaluru,"November 11th, 2025",35000,0
7852,390,Potpie AI,Bengaluru,"November 11th, 2025",50000,50000
7981,391,Procter & Gamble (P&G)   - Date Science,Mumbai,"November 11th, 2025",150000,0
7980,392,Procter & Gamble (P&G)   - IT,Mumbai,"November 11th, 2025",150000,0
7979,393,Procter & Gamble (P&G)  - Date Engineering,Mumbai,"November 11th, 2025",150000,0
8067,394,Prosperr.io,Bengaluru,"November 11th, 2025",60000,60000
5763,395,ProteanTecs - BI Automation,Bengaluru,"November 11th, 2025",40000,0
4751,396,ProteanTecs - Machine Learning-Operational and Quality,Bengaluru,"November 11th, 2025",40000,0
5765,397,ProteanTecs - Physical Design,Bengaluru,"November 11th, 2025",40000,0
7868,398,Purplle,Mumbai,"November 11th, 2025",60000,0
6337,399,PWC-Advisory National,Bengaluru,"November 11th, 2025",80000,0
8001,400,PWC-BSCO,Bengaluru,"November 11th, 2025",80000,0
8002,401,PWC-CEDA,Bengaluru,"November 11th, 2025",80000,0
7977,402,PWC-CTIO,"Gurgaon, Mumbai.","November 11th, 2025",80000,0
7978,403,PWC-DTDS,"Gurgaon, Mumbai.","November 11th, 2025",80000,0
8000,404,PWC-Finance Solutions,Mumbai,"November 11th, 2025",80000,0
7085,405,PWC-People Tech,Mumbai,"November 11th, 2025",80000,0
7903,406,Qapita Fintech India Private Limited -  AI Platform,Hyderabad,"November 11th, 2025",75000,0
7899,407,Qapita Fintech India Private Limited - Equity Management,Hyderabad,"November 11th, 2025",75000,0
7319,408,Quadeye,Gurgaon,"November 11th, 2025",300000,0
6268,409,QUALCOMM,Hyderabad,"November 11th, 2025",0,0
7878,410,Quantanite,Thane,"November 11th, 2025",40000,0
6295,411,Qube Research and Technology India LLP,Mumbai,"November 11th, 2025",311667,0
8126,412,Quick Digital Technologies (Raaho) - AI,Gurgaon,"November 11th, 2025",35000,0
8127,413,Quick Digital Technologies (Raaho) - Data Engineering,Gurgaon,"November 11th, 2025",35000,0
7942,414,Qure.ai Technologies Pvt. Ltd,Mumbai,"November 11th, 2025",100000,0
7581,415,Qure.ai Technologies Pvt. Ltd. - Full Stack Engineer (AI Domain),Bengaluru,"November 11th, 2025",100000,0
8161,416,Raffish Agency,Bengaluru,"November 11th, 2025",1000,0
6315,417,Rahi Platform Technologies,Pune,"November 11th, 2025",50000,0
5978,418,Razorpay,Bengaluru,"November 11th, 2025",75000,0
7945,419,Red Nucleus,Pune,"November 11th, 2025",0,0
7234,420,Remedo Clinitech Pvt. Ltd.,Noida,"November 11th, 2025",20000,0
6215,421,RingCentral India Pvt Ltd,Bengaluru,"November 11th, 2025",0,0
7083,422,"RISA Labs, Inc - Healthcare -Product",Bengaluru,"November 11th, 2025",50000,0
7680,423,Round The Clock Technologies - Tech,Noida,"November 11th, 2025",50000,0
8160,424,RT Vision Technologies Pvt. Ltd - Design and Implementation,Greater Noida,"November 11th, 2025",35000,0
8159,425,RT Vision Technologies Pvt. Ltd - Development ICP Algorithm,Greater Noida,"November 11th, 2025",35000,0
5308,426,"Rubrik,Bengaluru",Bengaluru,"November 11th, 2025",300000,0
7998,427,Rupeeflo ( DMA Rupeeflo Technologies Private Limited ) - Growth,Bengaluru,"November 11th, 2025",50000,0
7999,428,Rupeeflo ( DMA Rupeeflo Technologies Private Limited ) - Product Management,Bengaluru,"November 11th, 2025",50000,0
7997,429,Rupeeflo ( DMA Rupeeflo Technologies Private Limited ) - Software Development,Bengaluru,"November 11th, 2025",50000,0
7863,430,Saarathi Finance and Credit Pvt Ltd - Debt Syndication,Mumbai,"November 11th, 2025",40000,0
7862,431,Saarathi Finance and Credit Pvt Ltd - Risk Analytics and Data Science,Mumbai,"November 11th, 2025",40000,0
8144,432,Sagepilot AI Technologies Pvt Ltd - Full Stack & AI,Bengaluru,"November 11th, 2025",50000,0
8142,433,Sagepilot AI Technologies Pvt Ltd - Management,Bengaluru,"November 11th, 2025",40000,0
8143,434,Sagepilot AI Technologies Pvt Ltd - Sales & Marketing,Bengaluru,"November 11th, 2025",40000,0
8102,435,SALTY E-Commerce Private Limited - Project Neuralshift,Delhi,"November 11th, 2025",50000,0
8101,436,SALTY E-Commerce Private Limited - Project Runway,Delhi,"November 11th, 2025",50000,0
8103,437,SALTY E-Commerce Private Limited - Project StockFlow,Delhi,"November 11th, 2025",50000,0
7904,438,Samaro Software Pvt Ltd  - Data Science,Mumbai,"November 11th, 2025",30000,30000
7900,439,Samaro Software Pvt Ltd  - Machine Learning,Mumbai,"November 11th, 2025",35000,35000
7901,440,Samaro Software Pvt Ltd - Front End development,Mumbai,"November 11th, 2025",35000,35000
7905,441,Samaro Software Pvt Ltd - Marketing,Mumbai,"November 11th, 2025",15000,15000
7902,442,Samaro software pvt ltd - Mobile Front End development,Mumbai,"November 11th, 2025",35000,35000
7940,443,Sarda Metals & Alloys Ltd - Electronics,Vizianagaram,"November 11th, 2025",20000,0
7941,444,Sarda Metals & Alloys Ltd - Mechanical,Vizianagaram,"November 11th, 2025",20000,0
7970,445,Saviynt,Bengaluru,"November 11th, 2025",0,0
7971,446,Schneider Electric,"Mumbai, Mysore, Ahmednagar, Vadodara","November 11th, 2025",35000,0
4729,447,SEDEMAC Mechatronics Limited,Pune,"November 11th, 2025",75000,0
7946,448,ServiceNow,Hyderabad / Bengaluru,"November 11th, 2025",0,0
8024,449,sfHawk solutions,Pune,"November 11th, 2025",40000,0
6546,450,SFInTech,Ahmedabad,"November 11th, 2025",35000,0
8109,451,ShareChat,Bengaluru,"November 11th, 2025",120000,120000
8056,452,Sharp Laser Component,Thane,"November 11th, 2025",12000,0
5131,453,Shell India Markets Pvt Limited,Bengaluru,"November 11th, 2025",20000,0
7663,454,Shipon Group - Non Tech,Bengaluru,"November 11th, 2025",25000,25000
7662,455,Shipon Group - Tech,Bengaluru,"November 11th, 2025",40000,40000
6194,456,Siemens EDA India Private Limited- Winter ( Digital Profile ),Noida,"November 11th, 2025",50000,50000
7392,457,Siemens EDA India Private Limited- Winter ( Software Profile ),Noida,"November 11th, 2025",50000,50000
7433,458,Siemens Healthcare Private Limited- Hyderabad/Bengaluru,Bengaluru,"November 11th, 2025",40000,0
7865,459,Siemens Technology & Services Pvt Ltd,Bengaluru,"November 11th, 2025",40000,40000
7548,460,Sigma Infosolutions Limited - Ahmedabad,Ahmedabad,"November 11th, 2025",52000,0
4798,461,"Singlestore India Pvt Ltd,Hyderabad",Hyderabad,"November 11th, 2025",150000,0
7947,462,Skydo Technologies Pvt. Ltd - Growth,Bengaluru,"November 11th, 2025",75000,0
7955,463,Skydo Technologies Pvt. Ltd - Marketing,Bengaluru,"November 11th, 2025",75000,0
7951,464,Skydo Technologies Pvt. Ltd - Operations,Bengaluru,"November 11th, 2025",75000,0
7907,465,"Skyworks Semiconductor Pvt. Ltd.,",Bengaluru,"November 11th, 2025",55000,55000
6333,466,SMARBL Technologies Private Limited,Pune,"November 11th, 2025",50000,0
7948,467,Societe Generale Global Solution Center,Bengaluru,"November 11th, 2025",65000,0
7586,468,Spinny's,Gurgaon,"November 11th, 2025",40000,40000
6461,469,ST Microelectronics,Noida,"November 11th, 2025",45000,0
6277,470,Stampmyvisa- AI & ML,Bengaluru,"November 11th, 2025",55000,55000
6571,471,Stampmyvisa- Product Management,Bengaluru,"November 11th, 2025",40000,40000
6291,472,Stampmyvisa- Software Engineering,Bengaluru,"November 11th, 2025",55000,55000
7922,473,Standard Chartered Modelling and Analytics Centre Pvt Ltd,Bengaluru,"November 11th, 2025",40000,0
6275,474,STIC Soft E-Solutions Private Limited,Hyderabad,"November 11th, 2025",35000,0
7325,475,STMicroelectronics - Analog / Mixed Signal,Noida,"November 11th, 2025",40000,0
7324,476,STMicroelectronics - Digital Design & Verification,Noida,"November 11th, 2025",40000,0
8040,477,STN 10xscale Technology Private Limited - Edu Tech,Hyderabad,"November 11th, 2025",35000,35000
8039,478,STN 10xscale Technology Private Limited - Healthcare and AI,Hyderabad,"November 11th, 2025",0,40000
7975,479,Stripe,Bengaluru,"November 11th, 2025",200000,0
8155,480,Sundial Systems Pvt. Ltd. - Data Science - Bengaluru,Bengaluru,"November 11th, 2025",150000,0
8156,481,Sundial Systems Pvt. Ltd. - Full-stack Engineering - Bengaluru,Bengaluru,"November 11th, 2025",150000,0
6178,482,SuperAGI,Bengaluru,"November 11th, 2025",100000,0
6605,483,Svamaan Financial Services Pvt. Ltd,Mumbai,"November 11th, 2025",40000,40000
7628,484,Swiggy Private Limited,Bengaluru,"November 11th, 2025",40000,40000
8060,485,Synchrony - API Developer,Hyderabad,"November 11th, 2025",45000,45000
8057,486,Synchrony - Backend Developer,Hyderabad,"November 11th, 2025",45000,45000
8059,487,Synchrony - Front End and API Engineering,Hyderabad,"November 11th, 2025",45000,45000
8058,488,Synchrony - Full Stack Developers,Hyderabad,"November 11th, 2025",45000,45000
4779,489,"Syneos Health, Gurugram",Gurgaon,"November 11th, 2025",0,0
8042,490,TCG Crest  - Neuronal connections,Kolkata,"November 11th, 2025",0,0
8041,491,TCG Crest - AI/ML,Kolkata,"November 11th, 2025",0,0
8045,492,TCG Crest - Creating a VR arena for electrophysiological,Kolkata,"November 11th, 2025",0,0
8044,493,TCG Crest - Ion channel library for MOOSE,Kolkata,"November 11th, 2025",0,0
8043,494,TCG Crest - NeuroML2 reader/writer for MOOSE,Kolkata,"November 11th, 2025",0,0
8097,495,Teleparty - Android Development,Bengaluru,"November 11th, 2025",75000,75000
8099,496,Teleparty - Data Engineering,Bengaluru,"November 11th, 2025",75000,75000
8095,497,Teleparty - Full Stack Development,Bengaluru,"November 11th, 2025",75000,75000
8098,498,Teleparty - iOS Development,Bengaluru,"November 11th, 2025",75000,75000
6496,499,Telus AI -  Solution Engineering,Bengaluru,"November 11th, 2025",70000,0
6495,500,Telus AI - Machine Learning,Bengaluru,"November 11th, 2025",150000,0
7305,501,TELUS AI- DevOps and Data Engineering,Bengaluru,"November 11th, 2025",80000,0
4890,502,Telus International - Software Engineering,Bengaluru,"November 11th, 2025",102000,0
5008,503,Tenstorrent,Bengaluru,"November 11th, 2025",100000,0
5224,504,Texas Instruments - Analog,Bengaluru,"November 11th, 2025",60000,0
5236,505,Texas Instruments - Embedded Software,Bengaluru,"November 11th, 2025",60000,0
6596,506,Theta Measurement & Control Solutions Pvt. Ltd.,Pune,"November 11th, 2025",25000,25000
7826,507,THINKBYTE TECHNOLOGIES PRIVATE LIMITED - Applied AI Solutions,Bengaluru,"November 11th, 2025",20000,0
7827,508,THINKBYTE TECHNOLOGIES PRIVATE LIMITED - Business Operations and Strategy,Vijayawada,"November 11th, 2025",20000,20000
5166,509,"Total Environment Building Systems Private Limited,Bengaluru",Bengaluru,"November 11th, 2025",0,0
6248,510,Trexquant India Business Consulting LLP,Gurgaon,"November 11th, 2025",500000,0
7838,511,Trisim Technologies Pvt Ltd,Pune,"November 11th, 2025",30000,30000
7949,512,Triumph Motorcycles,Jaipur,"November 11th, 2025",0,0
7246,513,Truuchem Technologies Pvt Ltd (Atomgrid),Bengaluru,"November 11th, 2025",30000,0
8022,514,Truva (Porch Technologies Private Limited) - TruIQ,Mumbai,"November 11th, 2025",110000,0
8023,515,Truva (Porch Technologies Private Limited) - Visit Assistant,Bengaluru,"November 11th, 2025",110000,0
7918,516,"UBER - Data Analytics, Hyderabad/Bengaluru", Hyderabad/Bengaluru,"November 11th, 2025",187916,0
6157,517,"UBER - Data Science, Hyderabad/Bengaluru",Hyderabad,"November 11th, 2025",0,0
5040,518,"UBER - Software Engineer, Hyderabad/Bengaluru",Bengaluru,"November 11th, 2025",187916,0
7482,519,UBS - GWM Global IM APAAC,Mumbai,"November 11th, 2025",60000,0
7281,520,UBS - RAS Executive Treasury,Pune,"November 11th, 2025",60000,0
7991,521,UBS - RAS One AIM - Mumbai,Mumbai,"November 11th, 2025",60000,0
7370,522,UBS- Global Banking,Mumbai,"November 11th, 2025",0,0
7390,523,UBS- Global Quantitative Risk Modelling,Mumbai,"November 11th, 2025",60000,0
7383,524,UBS- Group Risk Control Data Intelligence,Hyderabad,"November 11th, 2025",60000,0
7278,525,UBS QRM,Mumbai,"November 11th, 2025",60000,0
7990,526,UBS-AM COO,Mumbai,"November 11th, 2025",60000,0
8010,527,"UBS-CFO - Group Treasury (LFMG, India)",Mumbai,"November 11th, 2025",60000,0
7277,528,UBS-MRQ,Mumbai,"November 11th, 2025",60000,0
7992,529,UBS-Product Control AMER,Mumbai,"November 11th, 2025",60000,0
7279,530,UBS-RC MRR,Pune,"November 11th, 2025",60000,0
8028,531,Univest Communication Technologies Pvt Ltd - Digital Marketing,Gurgaon,"November 11th, 2025",35000,0
8026,532,"Univest Communication Technologies Pvt Ltd - Founder’s office, Intern",Gurgaon,"November 11th, 2025",35000,0
7412,533,Univest Communication Technologies Pvt Ltd - Marketing & CRM,Gurgaon,"November 11th, 2025",35000,0
8027,534,Univest Communication Technologies Pvt Ltd - Product,Gurgaon,"November 11th, 2025",40000,0
7972,535,Upswing Financial Technologies,Bengaluru,"November 11th, 2025",0,0
7855,536,UST- Infinity Labs - AI and ML,Thiruvananthapuram,"November 11th, 2025",50000,0
7856,537,UST- Infinity Labs - Data Science,Thiruvananthapuram,"November 11th, 2025",50000,0
8116,538,UST- IS AI Taskforce team,Thiruvananthapuram,"November 11th, 2025",50000,0
8115,539,UST- Smartops,Thiruvananthapuram,"November 11th, 2025",50000,0
8065,540,ValetEZ - Electronics - Inside Sale,Bengaluru,"November 11th, 2025",40000,40000
8066,541,ValetEZ - Electronics - Tech,Bengaluru,"November 11th, 2025",40000,0
7909,542,Varaha ClimateAg Private Limited - Android Development,Gurgaon,"November 11th, 2025",70000,70000
7912,543,Varaha ClimateAg Private Limited - Data Analyst,Gurgaon,"November 11th, 2025",70000,70000
7890,544,Varaha ClimateAg Private Limited - Front End Developer,Gurgaon,"November 11th, 2025",70000,70000
7913,545,Varaha ClimateAg Private Limited - Full-stack Developer,Gurgaon,"November 11th, 2025",70000,70000
6055,546,Varaha ClimateAg Private Limited - Growth and Strategy,Gurgaon,"November 11th, 2025",70000,0
7910,547,Varaha ClimateAg Private Limited - MLOps,Gurgaon,"November 11th, 2025",70000,70000
7914,548,Varaha ClimateAg Private Limited - Product Management & Analyst,Gurgaon,"November 11th, 2025",70000,70000
7950,549,VE Commercials,Indore,"November 11th, 2025",0,0
5891,550,Vegapay Technology Private Limited - Engineering,Bengaluru,"November 11th, 2025",40000,0
5893,551,Vegapay Technology Private Limited - Product Management,Gurgaon,"November 11th, 2025",40000,0
6363,552,Victoria's Secret - MBA Business Analytics,Bengaluru,"November 11th, 2025",0,0
7859,553,Viralo - Rigi Careers,Bengaluru,"November 11th, 2025",70000,0
7248,554,Virgio - Gen AI,Bengaluru,"November 11th, 2025",50000,0
7563,555,VIRGIO - TESLA,Bengaluru,"November 11th, 2025",50000,0
7247,556,Virgio - UI Engineering,Bengaluru,"November 11th, 2025",50000,50000
4837,557,"VISA,Bengaluru",Bengaluru,"November 11th, 2025",0,0
7873,558,Viven.ai,Bengaluru,"November 11th, 2025",130000,0
4726,559,"Voicegain (Resolvity, Inc)",Bengaluru,"November 11th, 2025",42000,0
5141,560,Walmart,Bengaluru,"November 11th, 2025",0,0
7915,561,Wayfair Global Technology Pvt. Ltd- GST - Java Backend,Bengaluru,"November 11th, 2025",100000,0
7973,562,WealthBeacon AI,Bengaluru,"November 11th, 2025",80000,0
7819,563,Webless AI - Analytics,San Francisco,"November 11th, 2025",75000,0
7820,564,Webless AI - Backend,San Francisco,"November 11th, 2025",75000,0
7821,565,Webless AI - Frontend,San Francisco,"November 11th, 2025",75000,0
7818,566,Webless AI - Growth,San Francisco,"November 11th, 2025",60000,0
5264,567,"Western Digital (SANDISK),Bengaluru",Bengaluru,"November 11th, 2025",0,0
8092,568,Wiffy - AI Implementation,Mumbai,"November 11th, 2025",50000,0
8091,569,Wiffy - Founder's Office,Mumbai,"November 11th, 2025",30000,0
6153,570,"WILP - Additive Manufacturing, Hyderabad",Hyderabad,"November 11th, 2025",25000,0
8035,571,WILP- Advanced Driver Assistance System (ADAS),Hyderabad,"November 11th, 2025",25000,25000
8038,572,WILP- AI and Quantum computing,Hyderabad,"November 11th, 2025",25000,25000
8037,573,WILP- Artificial Intelligence – Continuous Integration,Hyderabad,"November 11th, 2025",25000,25000
8048,574,WILP- Autocyber security,Hyderabad,"November 11th, 2025",25000,25000
8049,575,WILP- Automotive Networks and Communication,Chennai,"November 11th, 2025",25000,25000
7623,576,WILP- Automotive vehicle lab,Hyderabad,"November 11th, 2025",25000,0
8036,577,WILP- Centre of excellence-operations,Hyderabad,"November 11th, 2025",25000,25000
6151,578,WILP- Communication network lab,Hyderabad,"November 11th, 2025",25000,25000
8025,579,WILP- Computer vision for embedded systems,South Goa,"November 11th, 2025",25000,0
6606,580,WILP- Electric and hybrid vehicle,Hyderabad,"November 11th, 2025",25000,0
6159,581,WILP- Instrumentation and control engineering,Hyderabad,"November 11th, 2025",25000,0
7744,582,WILP- IOT and smart manufacturing,Bengaluru,"November 11th, 2025",25000,0
8033,583,WILP- Special project- Autonomous Vehicle,Hyderabad,"November 11th, 2025",0,0
8029,584,WILP- Special project- Pen testing,Hyderabad,"November 11th, 2025",0,0
8034,585,WILP- Special project-Smart manufacturing,Bengaluru,"November 11th, 2025",0,0
8050,586,WILP- VLSI,Hyderabad,"November 11th, 2025",25000,25000
8151,587,WILP_BITS SPANDA Foundation,Hyderabad,"November 11th, 2025",-,-
8152,588,WILP_Special projects_BITS SPANDA Foundation,Hyderabad,"November 11th, 2025",-,-
7380,589,WILP-Automotive Competency Center (ACC),Chennai,"November 11th, 2025",25000,0
7221,590,Windfall Research Limited,Bengaluru,"November 11th, 2025",15000,0
7224,591,WizLearnr,Hyderabad,"November 11th, 2025",20000,0
6576,592,Woyage AI Solutions Pvt. Ltd.,Bengaluru,"November 11th, 2025",80000,0
7857,593,Y Equipment Services Pvt. Ltd -  Design,Noida,"November 11th, 2025",0,20000
7858,594,Y Equipment Services Pvt. Ltd - Structural Engineering,Noida,"November 11th, 2025",0,20000
7860,595,Y Equipment Services Pvt. Ltd.-  Infrastructure Engg. & Mgmt,Noida,"November 11th, 2025",0,20000
4752,596,"Yugabyte Software Pvt. Ltd., Bengaluru",Bengaluru,"November 11th, 2025",125000,0
7706,597,ZAMP.AI,Bengaluru,"November 11th, 2025",75000,0
7063,598,Zeo - Product Content,Delaware,"November 11th, 2025",40000,0
5018,599,Zeo Auto - Product Growth,Delaware,"November 11th, 2025",40000,0
5188,600,"Zeotap India Pvt. Ltd.,Bengaluru",Bengaluru,"November 11th, 2025",65000,0
7330,601,Zeta,Bengaluru,"November 11th, 2025",110000,110000
8078,602,Zetwerk - Business System,Bengaluru,"November 11th, 2025",50000,50000
8081,603,Zetwerk - Procurement Cost Transformation,Bengaluru,"November 11th, 2025",50000,50000
8074,604,Zetwerk - Solar Module Line-1 – ZAP91,Bengaluru,"November 11th, 2025",50000,50000
8077,605,Zetwerk - Solar Module Line-2 – ZAP91,Bengaluru,"November 11th, 2025",50000,50000
8082,606,Zetwerk - Structural Steel Fabrication Shop,"Wardha, Nagpur","November 11th, 2025",50000,50000
7881,607,ZF India Technology Center - Continuous Build Test Automation,Hyderabad,"November 11th, 2025",40000,0
7882,608,ZF India Technology Center - Data-Driven Automation,Hyderabad,"November 11th, 2025",40000,0
7883,609,ZF India Technology Center - Software Tools Automation,Hyderabad,"November 11th, 2025",40000,0
7884,610,ZF India Technology Center - SW Requirements automation,Hyderabad,"November 11th, 2025",40000,0
7974,611,Zinnia,Pune / Hyd / Noida,"November 11th, 2025",0,0
7568,612,ZIPPEE,Gurgaon,"November 11th, 2025",30000,0
7886,613,Zolve Innovations Pvt. Ltd - Artificial Intelligence,Bengaluru,"November 11th, 2025",50000,0
7885,614,Zolve Innovations Pvt. Ltd - Core Engineering,Bengaluru,"November 11th, 2025",50000,0
5957,615,Zolve Innovations Pvt. Ltd - Fintech,Bengaluru,"November 11th, 2025",50000,0
7597,616,Zomato -  SDE,Gurgaon,"November 11th, 2025",150000,0
7610,617,ZS - Tech Innovation Lab,Bengaluru,"November 11th, 2025",50000,0`;

const getDomainForCompany = (name: string): string => {
    const lowerName = name.toLowerCase();

    if (/\b(consulting|capability network|advisors|kearney|bain|pwc|kpmg)\b/i.test(lowerName)) return 'Consulting';
    if (/\b(securities|capital|financial|finance|bank|sachs|morgan stanley|nomura|jpmc|blackrock|ubs|credit|fund|fintech|investment|money|groww|razorpay|zeta)\b/i.test(lowerName)) return 'Finance & Fintech';
    if (/\b(semiconductor|microelectronics|hardware|qualcomm|nvidia|intel|amd|arm|micron|infineon|ti|texas instruments|analog|vlsi|marvell|nxp|stmicroelectronics|western digital)\b/i.test(lowerName)) return 'Hardware & Semiconductor';
    if (/\b(ai|analytics|data science|quant|machine learning|ml|vision)\b/i.test(lowerName)) return 'AI & Data Science';
    if (/\b(software|technologies|systems|labs|tech|digital|it|cloud|networks|netapp|google|amazon|microsoft|meta|oracle|cisco|sap|ibm|apple)\b/i.test(lowerName)) return 'Software & IT';
    if (/\b(ecommerce|e-commerce|flipkart|meesho|zomato|swiggy|myntra|nykaa|retail|mart)\b/i.test(lowerName)) return 'E-commerce & Retail';
    if (/\b(health|pharma|biologics|medical|biocon|pfizer|novartis|lilly)\b/i.test(lowerName)) return 'Healthcare & Pharma';
    if (/\b(auto|motors|bmw|mercedes|automotive|commercial vehicles|zf)\b/i.test(lowerName)) return 'Automotive';
    if (/\b(games|gaming|ea)\b/i.test(lowerName)) return 'Media & Gaming';
    if (/\b(logistics|warehousing|supply chain|shipping)\b/i.test(lowerName)) return 'Logistics & Supply Chain';
    if (/\b(engineering|manufacturing|geotechnica|aerospace|hughes|ge|siemens|carrier|baker hughes)\b/i.test(lowerName)) return 'Core Engineering';
    
    return 'Other';
};


const parseStipend = (stipendStr: string): number => {
  if (!stipendStr || stipendStr.trim() === '-' || stipendStr.trim() === '') {
    return 0;
  }
  const cleanedStr = stipendStr.replace(/["',]/g, '').split(' ')[0].trim();
  const value = parseInt(cleanedStr, 10);
  return isNaN(value) ? 0 : value;
};

const parseData = (csv: string): InternshipData[] => {
  const lines = csv.trim().split('\n');
  const header = lines.shift();
  if (!header) return [];

  return lines.map((line) => {
    // Regex to split by comma but ignore commas inside quotes
    const values = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
    const stationName = values[2]?.replace(/"/g, '').trim() || '';

    return {
      stationId: values[0]?.trim() || '',
      slNo: parseInt(values[1]?.trim() || '0', 10),
      stationName,
      location: values[3]?.replace(/"/g, '').trim() || '',
      announcementDate: values[4]?.replace(/"/g, '').trim() || '',
      stipendFD: parseStipend(values[5]),
      stipendHD: parseStipend(values[6]),
      domain: getDomainForCompany(stationName),
    };
  });
};

const App: React.FC = () => {
  const [allData, setAllData] = useState<InternshipData[]>([]);
  const [isFiltered, setIsFiltered] = useState(true);
  const [selectedDomain, setSelectedDomain] = useState<string>('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const data = parseData(CSV_DATA);
    setAllData(data);
    setLoading(false);
  }, []);

  const allDomains = useMemo(() => {
    const domains = new Set(allData.map(item => item.domain));
    return ['All', ...Array.from(domains).sort()];
  }, [allData]);

  const displayedData = useMemo(() => {
    let data = allData;
    if (isFiltered) {
      data = data.filter(item => item.stipendHD > 0 && item.stipendFD <= item.stipendHD);
    }
    if (selectedDomain !== 'All') {
        data = data.filter(item => item.domain === selectedDomain);
    }
    return data;
  }, [allData, isFiltered, selectedDomain]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-100">
        <div className="text-2xl font-semibold text-sky-600">Loading Dashboard...</div>
      </div>
    );
  }

  return <Dashboard 
            data={displayedData} 
            isFiltered={isFiltered} 
            setFiltered={setIsFiltered}
            allDomains={allDomains}
            selectedDomain={selectedDomain}
            setSelectedDomain={setSelectedDomain}
         />;
};

export default App;