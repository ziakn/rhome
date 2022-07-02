import { createI18n } from "vue-i18n/index";

const messages = {
  en: {
    //Main Menu
    dashboard: "Dashboard",
    ImportData: "Import Data",
    FAQ: "FAQ",
    about: "About",
    Blog: "Blog",


    //Support
    instantsupport: "Instant Support",
    Whatsapp: "Whatsapp",


    //User menu
    MyProfile: "My Profile",
    Pro: "Pro",
    Referrals: "Referrals",
    Billing: "Billing",
    Payments: "Payments",
    Notifications: "Notifications",
    InviteEmployee: "Invite Employee",
    AccountSettings: "Account Settings",
    SignOut: "Sign Out",
    Language: "Language",


    //components/calendar/CalendarAppq
    Calendar: "Calendar",
    AddEvent: "Add Event",


    //components/cards/Card1
    DueDate: "Due Date",
    Budget: "Budget",


    //components/cards/Card3
    AvgEarnings: "Avg. Earnings",
    TotalSales: "Total Sales",
    Connected: "Connected",
    Connect: "Connect",


    //components/custom/card/events-and-logs/Events
    Events: "Events",
    DownloadReport: "Download Report",


    //components/custom/card/events-and-logs/Logs
    Logs: "Logs",


    //components/custom/card/overview/CreditBalance
    CreditBalance: "Credit Balance",
    AdjustBalance: "Adjust Balance",
    USD: "USD",
    txt01: "Balance will increase the amount due on the customer's next invoice.",


    //components/custom/card/overview/Invoices
    Invoices: "Invoices",
    ThisYear: "This Year",
    Download: "Download",


    //components/custom/card/overview/PaymentMetod
    PaymentMethods: "Payment Methods",
    Addnewmethod: "Add new method",
    Mastercard: "Mastercard",
    Primary: "Primary",
    SetasPrimary: "Set as Primary",
    //lot of text below on this page, but seems like that page is inactive


    //components/dropdown/Dropdown1
    FilterOptions: "Filter Options",
    Status: "Status",
    Approved: "Approved",
    Pending: "Pending",
    InProcess: "In Process",
    Rejected: "Rejected",
    MemberType: "Member Type",
    Author: "Author",
    Customer: "Customer",
    NEnabled: "Enabled",
    Reset: "Reset",
    Apply: "Apply",


    //components/dropdown/Dropdown2
    QuickActions: "Quick Actions",
    Inviteemployee: "Invite employee",
    CreateInvoice: "Create invoice",
    CreatePayments: "Create payments",
    Subscription: "Subscription",
    Apps: "Apps",
    Statements: "Statements",
    Account: "Account",
    Reports: "Reports",
    DeleteCustomer: "Delete Customer",
    AddContact: "Add Contact",
    Contacts: "Contacts",
    InviteContacts: "Invite Contacts",
    Groups: "Groups",
    CreateGroup: "Create Group",
    InviteMembers: "Invite Members",
    Settings: "Settings",


    //components/Folder
    Finance: "Finance",


    //components/highliters/CodeHighlihter
    copy: "copy",

    //components/highliters/CodeHighlihter
    //what is it?


    //src/R_About
    txt02: "What is this all about?",
    txt03: "Working from home is the new normal. What was a necessity during the pandemic is now finding its place in the post-pandemic world. However, while most companies are discussing the question of how much time employees spend working outside the office (hybrid models and completely remote teams), employees start wondering where they could spend that time. Couldn’t office be anywhere if a remote home was there too?",
    txt04: "The new normal came with a huge demand for more flexibility. Employees are requesting to work not only from home but from anywhere. In our surveys and interviews, we found out that employees could imagine trading a certain amount of their variable payment for the benefit of working remotely for a certain amount of time per year.",
    txt05: "However, we also know that you as employers have a hard time conquering the compliance risks and other administrational efforts for this kind of employee benefit.",
    txt06: "This is why we have decided to build rhome - to help you manage these, and to allow your employees to rhome much more easily! We are currently two cofounders - Julia as the CEO and Daniel as the CTO. If you would like to contact us, do not hesitate to write an E-mail to ",
    or: "or",
    txt07: "Looking forward to fruitful discussions!",


    //src/R_ApproveRequest
    TripInformation: "Trip Information",
    Name: "Name",
    Destination: "Destination",
    Days: "Days",
    Risk: "Risk",
    txt08: "The employee is traveling from",
    to: "to",
    Amountofdays: "Amount of days",
    TimeDifferenceToHQ: "Time difference to HQ",
    from: "from",
    hours: "hours",
    txt09: "Further points to consider",
    Assessment: "Assessment",
    txt10: "In this section rhome checks, if the requested trip is in line with internal policy of you as an employer. In case you haven't entered any specific rules, these sections’ assessments will stay grey. If you want to enter specific general rules in retrospect please visit your company profile.",
    More: "More",
    InternalPolicy: "Internal policy",
    txt11: "Corporate Tax & Permanent Establishment",
    SocialSecurity: "Social security",
    DataSecurity: "Data Security",
    ImmigrationLaw: "Immigration Law",
    EmploymentLaw: "Employment Law",
    txt12: "Are you sure want to do this?",
    Issue: "Issue",
    Action: "Action",
    Close: "Close",
    Yes: "Yes",
    txt13: "Are you sure want to do this?",
    Resolved: "Resolved",
    Verdict: "Verdict",
    txt14: "According to the information provided to us by the employee, we assume there could be a high potential for risk in the combination of circumstances.",
    txt15: "According to the information provided to us by the employee, we assume there could be a potential risk in the combination of circumstances.",
    txt16: "According to the information provided to us, we assume this trip will not bear substantial risks for the company.",
    Approve: "Approve",
    ConsultRhomeExperts: "Consult rhome experts",
    Reject: "Reject",
    IMPORTANTNOTICE: "IMPORTANT NOTICE",
    txt17: "Rhome does not provide legal or tax advice. We assess risks according to information received directly from employees. The recommendations stated here are based on an assessment by our legal partners and may require further investigation depending on the personal circumstances.",


    //src/R_ApproveRequest
    AmountOfDays: "Amount of days",
    txt18: "Checklist for your journey",
    txt19: "The following checklist ensures you are ready and prepared for your journey. This includes compliance topics that are mandatory, but also simple checks for whether you have good Wifi or a good place to work in your destination country.",
    txt20: "We encourage you to go through this checklist!",
    txt21: "To Do - Basics [MANDATORY]",
    txt22: "To Do - Stay & Work",
    txt23: "To Do - Community & Fun",


    //src/R_CreateTrip
    txt24: "Pick the date range of your trip",
    txt25: "Duration (days)",
    txt26: "Destination country",
    txt27: "Destination region or city",
    txt28: "Will you have meetings with local clients in the destination country?",
    No: "No",
    txt29: "Is this a cross-border commute?",
    txt30: "No",
    txt31: "I don't know",
    txt32: "How many days (including vacations) have you been to",
    txt33: "How many days (including vacations) have you been in another country in the last 12 months?",
    txt34: "before in the last 12 months?",
    Back: "Back",
    txt35: "Please wait...",
    

    //src/Dashboard
    Requests: "Requests",
    Employees: "Employees",
    Statistics: "Statistics",
    WelcomeRhome: "Welcome rhome!",
    txt36: "You support remote work - we think this is awesome.",
    txt37: "Invite your company (i.e., your HR manager)",
    txt38: "Enter the E-Mail address of your HR manager or general manager.",
    SendInvite: "Send Invite",
    txt39: "Note: Your company does not exist in our database. You can only create trips if your company is signed up.",
    txt40: "Invite them!",
    CreateTrip: "Create Trip",
    StartDate: "Start date",
    EndDate: "End date",
    Actions: "Actions",
    txt41: "Are you sure want to delete this trip?",
    DeleteTrip: "Delete trip",
    
    
    //src/DashboardEmployerListEmplo...
    InTotal: "In total",
    employees: "employees",
    Email: "Email",
    Nationality: "Nationality",
    Residency: "Residency",
    PlaceOfEmployment: "Place of employment",
    Role: "Role",
    
    
    //src/DashboardEmployerListRequest
    txt42: "Pending trip requests",
    txt43: "In total",
    Loading: "Loading",
    None: "None",
    txt44: "Consultation trip requests",
    txt45: "In total",
    requests: "requests",
    txt46: "Approved trip requests",
    txt47: "Destination of trip",
    txt48: "Origin country of company",
    txt49: "This request is considered high risk, find out why it is, and what to do to fix it in the checklist",
    here: "[here]",
    txt50: "This request is considered high risk, find out why it is, and what to do to fix it in the checklist",
    
    
    //src/EditProfileEmployee
    txt51: "Company you work for",
    txt52: "Citizenship (multiple possible)",
    CompanyRole: "Company Role",
    txt53: "Do you have signatory rights within your company?",
    txt54: "Are you in a leadership role? (e.g. Managing Director)",
    txt55: "Are you in a sales role?",
    txt56: "Countries where you own property",
    txt57: "Countries you have close bonds with (e.g. family, estate,",
    txt58: "Anything else we should know?",
    SaveProfile: "Save Profile",


    //src/EditProfileEmployer
    LegalCompanyName: "Legal Company Name",
    LegalCompanyAddress: "Legal Company Address",
    City: "City",
    Industry: "Industry",
    NumberOfEmployees: "Number of Employees",
    txt59: "Are you ISO 27-001 certified?",
    txt60: "Specify your company policy towards remote work. For instance, how many days do you allow employees to work remote? Which countries are allowed?",
    txt61: "Allowed days remote",
    DisallowedCountries: "Disallowed countries",
    AllowedTimezones: "Allowed timezones",
    NoPreference: "No preference",
    txt62: "Allowed coming home span",
    txt63: "Anything else we should know?",

    //src/EditTrip
    txt64: "Pick the date range of your trip",
    txt65: "Duration (days)",
    DestinationCountry: "DestinationCountry",
    DestinationRegion: "Destination region",
    txt66: "Will you have client meetings in the destination country?",
    txt67: "Will the place of tasks performance stay in the country of the company?",
    txt68: "Is this a cross-border commute?",
    txt69: "I don't know",
    txt70: "How many days have you been to ",
    txt71: "before in the last 12 months?",
    txt72: "How many days have you been in another country in the last 12 months?",
    Update: "Update",
    PleaseWait: "Please wait",
    
    
    //src/Faq
    txt73: "Frequently Asked Questions",


    //src/idontknow
    txt74: "This feature is coming soon",


    //src/InviteEmployee
    txt75: "Invite an employee of your organization to join rhome",
    txt76: "After a successful signup, the employee will show up in the",
    txt77: "general list of employees",
    
    
    //src/Onboarding_Employee
    Persona: "Persona",
    Review: "Review",
    EMail: "E-Mail",
    Password: "Password",
    txt78: "Company you work for",
    txt79: "Citizenship (multiple possible)",
    txt80: "Do you have signatory rights within your company?",
    txt81: "Are you in a leadership role? (e.g. Managing Director)",
    txt82: "Countries where you own property",
    txt83: "Countries you have close bonds with (e.g. family, estate,",
    txt84: "Thank you - this is all we need for now. Please review your input, and click submit to finish creating your account.",
    txt85: "Anything else we should know?",


    //src/Onboarding_Employer
    Policy: "Policy",
    txt86: "Country the company is registered in",
    NumberofEmployees: "Number of Employees",
    txt87: "Specify your company policy towards remote work. For instance, how many days do you allow employees to work remote? Which countries are allowed?",
    txt88: "Number of allowed days",
    txt89: "Specific No-Go countries for your employees",
    txt90: "Max. Return-to-office time in hours (e.g. max. 24hrs to return to office)",
    txt91: "Optional: If you have specific rules or an internal policy regarding remote work from abroad, specify them here.",
    txt92: "Thank you - this is all we need for now. Please review your input, and click submit to finish creating your account.",
    txt93: "Anything else we should know?",
    

    
    //src/Onboarding_Rhomer_iframe
    txt94: "Where are you going?",
    txt95: "We will help you plan the trip from 0 to 100.",
    txt96: "Have a specific destination in mind? If not.. try Fuerteventura, Spain!",
    txt97: "Is there a specific reason? (family, wife's origin, ..)",
    txt98: "For how long are you planning to stay?",
    txt99: "Pick the start/end date of your travel",
    txt100: "You are looking to go to",
    for: "for",
    txt101: "As reason you mention:",
    txt102: "Sounds like an awesome plan!",
    txt103: "The preliminary assessment leads us to the conclusion that further information is required.",
    ContinueToSignup: "Continue to signup",
    days: "days",

    //src/ProfileEmployee
    AboutMe: "About me",
    LocationDetails: "Location Details",
    EmploymentDetails: "Employment Details",
    
    
    //src/ProfileEmployer
    CompanyDetails: "Company Details",
    CompanyRules: "Company Rules",
    txt104: "About the company",

    //src/Statistics
    txt105: "Total number of employees and days per country",
    TotalEmployees: "Total employees",
    TotalDays: "Total days",
    txt106: "Total number of employees",


    //src/Trip
    txt107: "Awesome - it looks like your trip is approved!",
    txt108: "The employer is notified",


    //src/layout/footer/Footer
    Support: "Support",
    Home: "Home",
    Consultation: "Consultation",
    
    
    Dashboard: "Dashboard",
    AboutUs: "About Us",
    TripRequests: "Trip Requests",
    FAQs: "FAQs",

    //faq
    General: "General",
    Employer: "Employer",
    Employee: "Employee",


        //qa
    //gen
    q1: "What is rhome?",
    a1: "Rhome is a platform for the easy mangement of employees that are working remotely for the company and the associated risks in term of social security, corporate tax, and permanent establishment. ",
    q2: "What are the types of accounts that can be created?",
    a2: "There are three types of accounts: one for companies, one for its employees, and one for self-employeed persons.",
    q3: "Can a company invite its employees to join rhome?",
    a3: "Yes, for example the HR manager of the company can invite its employees to join rhome after creating the company account. An email will be sent to the employees with a link to sign up on rhome. Naturally, they can also manually sign up on the website as well.",
    q4: "What kind of risk profile is the rhome engine based on?",
    a4: "Currently, the risk a company is exposed to when following the advice of the rhome platform is minimal. However, in the future, the platform will support operating under multiple levels of risk that are individually adjustable for each company.",
    q5: "What is the checklist for when I create a trip?",
    a5: "You may use this checklist to prepare for your remote work trip! There are lots of things that you can forget or that are just plain annoying to deal with like getting a nicely priced flight or booking a coworking space. We also help with legal things such as VISA or A1 certificates and propose concrete steps to get those easily.",
    q6: "How quickly will you get back to us when we request assistance with a case?",
    a6: "One business day!",

    //emplyer
    q7: "How much do you charge for your services?",
    a7: "The current pricing is a flat yearly fee for your whole company (incl. all employees you currently employ). The packages are as follows: 5.000 EUR / year if you have less than 100 employees; 7.000 EUR / year if you have between 100 and 5000 employees; 15.000 EUR / year if you have between 5000 and 20000 employees; finally, 25.000 EUR / year for large corporations.",
    q8: "What is the benefit of working with Rhome?",
    a8: "It's simple: You never have to worry about compliance anymore - we take you by your hand and show you how to safely enable remote work for your employees. On the other side, we also take your employees by their hand and help them plan their trip and remote work.",
    q9: "What industries do you specialize in?",
    a9: "We support every industry.",
    q10: "Do you take care of payroll and taxes for flexible employees?",
    a10: "Not yet - planned for Q1 of 2023.",
    q11: "Are employees offered benefits/perks with their employment?",
    a11: "We are working on adding a special perks program by the end of 2022.",

    //employee
    q12: "Where can I find guidance on paperwork my employer requires for my remote work trip?",
    a12: "We take you by your hand and show you your exact tasks to enable your remote work trip.",
    q13: "How will I report exception time (vacation, sick, and personal time) relevant for remote work?",
    a13: "We will ask you in case that is needed!",

    
    
    CompanyRole1: "Company Role...",
    Select1: "Select...",
    Select2: "Select country...",
    Select3: "Select disallowed countries...",
    txt109: "E.g.: How many days are your employees allowed to work remotely from another country? Which countries are no-go countries?",
    





  },
  de: {
     //Main Menu
     dashboard: "de-Dashboard",
     ImportData: "de-Import Data",
     FAQ: "de-FAQ",
     about: "de-About",
     Blog: "de-Blog",
 
 
     //Support
     instantsupport: "de-Instant Support",
     Whatsapp: "de-Whatsapp",
 
 
     //User menu
     MyProfile: "de-My Profile",
     Pro: "de-Pro",
     Referrals: "de-Referrals",
     Billing: "de-Billing",
     Payments: "de-Payments",
     Notifications: "de-Notifications",
     InviteEmployee: "de-Invite Employee",
     AccountSettings: "de-Account Settings",
     SignOut: "de-Sign Out",
     Language: "de-Language",
 
 
     //components/calendar/CalendarAppq
     Calendar: "de-Calendar",
     AddEvent: "de-Add Event",
 
 
     //components/cards/Card1
     DueDate: "de-Due Date",
     Budget: "de-Budget",
 
 
     //components/cards/Card3
     AvgEarnings: "de-Avg. Earnings",
     TotalSales: "de-Total Sales",
     Connected: "de-Connected",
     Connect: "de-Connect",
 
 
     //components/custom/card/events-and-logs/Events
     Events: "de-Events",
     DownloadReport: "de-Download Report",
 
 
     //components/custom/card/events-and-logs/Logs
     Logs: "de-Logs",
 
 
     //components/custom/card/overview/CreditBalance
     CreditBalance: "de-Credit Balance",
     AdjustBalance: "de-Adjust Balance",
     USD: "de-USD",
     txt01: "de-Balance will increase the amount due on the customer's next invoice.",
 
 
     //components/custom/card/overview/Invoices
     Invoices: "de-Invoices",
     ThisYear: "de-This Year",
     Download: "de-Download",
 
 
     //components/custom/card/overview/PaymentMetod
     PaymentMethods: "de-Payment Methods",
     Addnewmethod: "de-Add new method",
     Mastercard: "de-Mastercard",
     Primary: "de-Primary",
     SetasPrimary: "de-Set as Primary",
     //lot of text below on this page, but seems like that page is inactive
 
 
     //components/dropdown/Dropdown1
     FilterOptions: "de-Filter Options",
     Status: "de-Status",
     Approved: "de-Approved",
     Pending: "de-Pending",
     InProcess: "de-In Process",
     Rejected: "de-Rejected",
     MemberType: "de-Member Type",
     Author: "de-Author",
     Customer: "de-Customer",
     NEnabled: "de-Enabled",
     Reset: "de-Reset",
     Apply: "de-Apply",
 
 
     //components/dropdown/Dropdown2
     QuickActions: "de-Quick Actions",
     Inviteemployee: "de-Invite employee",
     CreateInvoice: "de-Create invoice",
     CreatePayments: "de-Create payments",
     Subscription: "de-Subscription",
     Apps: "de-Apps",
     Statements: "de-Statements",
     Account: "de-Account",
     Reports: "de-Reports",
     DeleteCustomer: "de-Delete Customer",
     AddContact: "de-Add Contact",
     Contacts: "de-Contacts",
     InviteContacts: "de-Invite Contacts",
     Groups: "de-Groups",
     CreateGroup: "de-Create Group",
     InviteMembers: "de-Invite Members",
     Settings: "de-Settings",
 
 
     //components/Folder
     Finance: "de-Finance",
 
 
     //components/highliters/CodeHighlihter
     copy: "de-copy",
 

     //components/highliters/CodeHighlihter
     //what is it?
 
 
     //src/R_About
     txt02: "de-What is this all about?",
     txt03: "de-Working from home is the new normal. What was a necessity during the pandemic is now finding its place in the post-pandemic world. However, while most companies are discussing the question of how much time employees spend working outside the office (hybrid models and completely remote teams), employees start wondering where they could spend that time. Couldn’t office be anywhere if a remote home was there too?",
     txt04: "de-The new normal came with a huge demand for more flexibility. Employees are requesting to work not only from home but from anywhere. In our surveys and interviews, we found out that employees could imagine trading a certain amount of their variable payment for the benefit of working remotely for a certain amount of time per year.",
     txt05: "de-However, we also know that you as employers have a hard time conquering the compliance risks and other administrational efforts for this kind of employee benefit.",
     txt06: "de-This is why we have decided to build rhome - to help you manage these, and to allow your employees to rhome much more easily! We are currently two cofounders - Julia as the CEO and Daniel as the CTO. If you would like to contact us, do not hesitate to write an E-mail to ",
     or: "de-or",
     txt07: "de-Looking forward to fruitful discussions!",
 
 
     //src/R_ApproveRequest
     TripInformation: "de-Trip Information",
     Name: "de-Name",
     Destination: "de-Destination",
     Days: "de-Days",
     Risk: "de-Risk",
     txt08: "de-The employee is traveling from",
     to: "de-to",
     Amountofdays: "de-Amount of days",
     TimeDifferenceToHQ: "de-Time difference to HQ",
     from: "de-from",
     hours: "de-hours",
     txt09: "de-Further points to consider",
     Assessment: "de-Assessment",
     txt10: "de-In this section rhome checks, if the requested trip is in line with internal policy of you as an employer. In case you haven't entered any specific rules, these sections’ assessments will stay grey. If you want to enter specific general rules in retrospect please visit your company profile.",
     More: "de-More",
     InternalPolicy: "de-Internal policy",
     txt11: "de-Corporate Tax & Permanent Establishment",
     SocialSecurity: "de-Social security",
     DataSecurity: "de-Data Security",
     ImmigrationLaw: "de-Immigration Law",
     EmploymentLaw: "de-Employment Law",
     txt12: "de-Are you sure want to do this?",
     Issue: "de-Issue",
     Action: "de-Action",
     Close: "de-Close",
     Yes: "de-Yes",
     txt13: "de-Are you sure want to do this?",
     Resolved: "de-Resolved",
     Verdict: "de-Verdict",
     txt14: "de-According to the information provided to us by the employee, we assume there could be a high potential for risk in the combination of circumstances.",
     txt15: "de-According to the information provided to us by the employee, we assume there could be a potential risk in the combination of circumstances.",
     txt16: "de-According to the information provided to us, we assume this trip will not bear substantial risks for the company.",
     Approve: "de-Approve",
     ConsultRhomeExperts: "de-Consult rhome experts",
     Reject: "de-Reject",
     IMPORTANTNOTICE: "de-IMPORTANT NOTICE",
     txt17: "de-Rhome does not provide legal or tax advice. We assess risks according to information received directly from employees. The recommendations stated here are based on an assessment by our legal partners and may require further investigation depending on the personal circumstances.",
 
 
     //src/R_ApproveRequest
     AmountOfDays: "de-Amount of days",
     txt18: "de-Checklist for your journey",
     txt19: "de-The following checklist ensures you are ready and prepared for your journey. This includes compliance topics that are mandatory, but also simple checks for whether you have good Wifi or a good place to work in your destination country.",
     txt20: "de-We encourage you to go through this checklist!",
     txt21: "de-To Do - Basics [MANDATORY]",
     txt22: "de-To Do - Stay & Work",
     txt23: "de-To Do - Community & Fun",
 
 
     //src/R_CreateTrip
     txt24: "de-Pick the date range of your trip",
     txt25: "de-Duration (days)",
     txt26: "de-Destination country",
     txt27: "de-Destination region or city",
     txt28: "de-Will you have meetings with local clients in the destination country?",
     No: "de-No",
     txt29: "de-Is this a cross-border commute?",
     txt30: "de-No",
     txt31: "de-I don't know",
     txt32: "de-How many days (including vacations) have you been to",
     txt33: "de-How many days (including vacations) have you been in another country in the last 12 months?",
     txt34: "de-before in the last 12 months?",
     Back: "de-Back",
     txt35: "de-Please wait...",
     
 
     //src/Dashboard
     Requests: "de-Requests",
     Employees: "de-Employees",
     Statistics: "de-Statistics",
     WelcomeRhome: "de-Welcome rhome!",
     txt36: "de-You support remote work - we think this is awesome.",
     txt37: "de-Invite your company (i.e., your HR manager)",
     txt38: "de-Enter the E-Mail address of your HR manager or general manager.",
     SendInvite: "de-Send Invite",
     txt39: "de-Note: Your company does not exist in our database. You can only create trips if your company is signed up.",
     txt40: "de-Invite them!",
     CreateTrip: "de-Create Trip",
     StartDate: "de-Start date",
     EndDate: "de-End date",
     Actions: "de-Actions",
     txt41: "de-Are you sure want to delete this trip?",
     DeleteTrip: "de-Delete trip",
     
     
     //src/DashboardEmployerListEmplo...
     InTotal: "de-In total",
     employees: "de-employees",
     Email: "de-Email",
     Nationality: "de-Nationality",
     Residency: "de-Residency",
     PlaceOfEmployment: "de-Place of employment",
     Role: "de-Role",
     
     
     //src/DashboardEmployerListRequest
     txt42: "de-Pending trip requests",
     txt43: "de-In total",
     Loading: "de-Loading",
     None: "de-None",
     txt44: "de-Consultation trip requests",
     txt45: "de-In total",
     requests: "de-requests",
     txt46: "de-Approved trip requests",
     txt47: "de-Destination of trip",
     txt48: "de-Origin country of company",
     txt49: "de-This request is considered high risk, find out why it is, and what to do to fix it in the checklist",
     here: "de-[here]",
     txt50: "de-This request is considered high risk, find out why it is, and what to do to fix it in the checklist",
     
     
     //src/EditProfileEmployee
     txt51: "de-Company you work for",
     txt52: "de-Citizenship (multiple possible)",
     CompanyRole: "de-Company Role",
     txt53: "de-Do you have signatory rights within your company?",
     txt54: "de-Are you in a leadership role? (e.g. Managing Director)",
     txt55: "de-Are you in a sales role?",
     txt56: "de-Countries where you own property",
     txt57: "de-Countries you have close bonds with (e.g. family, estate,",
     txt58: "de-Anything else we should know?",
     SaveProfile: "de-Save Profile",
 
 
     //src/EditProfileEmployer
     LegalCompanyName: "de-Legal Company Name",
     LegalCompanyAddress: "de-Legal Company Address",
     City: "de-City",
     Industry: "de-Industry",
     NumberOfEmployees: "de-Number of Employees",
     txt59: "de-Are you ISO 27-001 certified?",
     txt60: "de-Specify your company policy towards remote work. For instance, how many days do you allow employees to work remote? Which countries are allowed?",
     txt61: "de-Allowed days remote",
     DisallowedCountries: "de-Disallowed countries",
     AllowedTimezones: "de-Allowed timezones",
     NoPreference: "de-No preference",
     txt62: "de-Allowed coming home span",
     txt63: "de-Anything else we should know?",
 
     //src/EditTrip
     txt64: "de-Pick the date range of your trip",
     txt65: "de-Duration (days)",
     DestinationCountry: "de-DestinationCountry",
     DestinationRegion: "de-Destination region",
     txt66: "de-Will you have client meetings in the destination country?",
     txt67: "de-Will the place of tasks performance stay in the country of the company?",
     txt68: "de-Is this a cross-border commute?",
     txt69: "de-I don't know",
     txt70: "de-How many days have you been to ",
     txt71: "de-before in the last 12 months?",
     txt72: "de-How many days have you been in another country in the last 12 months?",
     Update: "de-Update",
     PleaseWait: "de-Please wait",
     
     
     //src/Faq
     txt73: "de-Frequently Asked Questions",
 
 
     //src/idontknow
     txt74: "de-This feature is coming soon",
 
 
     //src/InviteEmployee
     txt75: "de-Invite an employee of your organization to join rhome",
     txt76: "de-After a successful signup, the employee will show up in the",
     txt77: "de-general list of employees",
     
     
     //src/Onboarding_Employee
     Persona: "de-Persona",
     Review: "de-Review",
     EMail: "de-E-Mail",
     Password: "de-Password",
     txt78: "de-Company you work for",
     txt79: "de-Citizenship (multiple possible)",
     txt80: "de-Do you have signatory rights within your company?",
     txt81: "de-Are you in a leadership role? (e.g. Managing Director)",
     txt82: "de-Countries where you own property",
     txt83: "de-Countries you have close bonds with (e.g. family, estate,",
     txt84: "de-Thank you - this is all we need for now. Please review your input, and click submit to finish creating your account.",
     txt85: "de-Anything else we should know?",
 
 
     //src/Onboarding_Employer
     Policy: "de-Policy",
     txt86: "de-Country the company is registered in",
     NumberofEmployees: "de-Number of Employees",
     txt87: "de-Specify your company policy towards remote work. For instance, how many days do you allow employees to work remote? Which countries are allowed?",
     txt88: "de-Number of allowed days",
     txt89: "de-Specific No-Go countries for your employees",
     txt90: "de-Max. Return-to-office time in hours (e.g. max. 24hrs to return to office)",
     txt91: "de-Optional: If you have specific rules or an internal policy regarding remote work from abroad, specify them here.",
     txt92: "de-Thank you - this is all we need for now. Please review your input, and click submit to finish creating your account.",
     txt93: "de-Anything else we should know?",
     
 
     
     //src/Onboarding_Rhomer_iframe
     txt94: "de-Where are you going?",
     txt95: "de-We will help you plan the trip from 0 to 100.",
     txt96: "de-Have a specific destination in mind? If not.. try Fuerteventura, Spain!",
     txt97: "de-Is there a specific reason? (family, wife's origin, ..)",
     txt98: "de-For how long are you planning to stay?",
     txt99: "de-Pick the start/end date of your travel",
     txt100: "de-You are looking to go to",
     for: "de-for",
     txt101: "de-As reason you mention:",
     txt102: "de-Sounds like an awesome plan!",
     txt103: "de-The preliminary assessment leads us to the conclusion that further information is required.",
     ContinueToSignup: "de-Continue to signup",
     days: "de-days",
 
     //src/ProfileEmployee
     AboutMe: "de-About me",
     LocationDetails: "de-Location Details",
     EmploymentDetails: "de-Employment Details",
     
     
     //src/ProfileEmployer
     CompanyDetails: "de-Company Details",
     CompanyRules: "de-Company Rules",
     txt104: "de-About the company",
 
     //src/Statistics
     txt105: "de-Total number of employees and days per country",
     TotalEmployees: "de-Total employees",
     TotalDays: "de-Total days",
     txt106: "de-Total number of employees",
 
 
     //src/Trip
     txt107: "de-Awesome - it looks like your trip is approved!",
     txt108: "de-The employer is notified",


     //src/layout/footer/Footer
    Support: "de-Support",
    Home: "de-Home",
    Consultation: "de-Consultation",
    Dashboard: "de-Dashboard",
    AboutUs: "de-About Us",
    TripRequests: "de-Trip Requests",
    FAQs: "de-FAQs",


    //faq
    General: "de-General",
    Employer: "de-Employer",
    Employee: "de-Employee",

    //qa
    //gen
    qwer: "de-What is rhome?",
    a1: "de-Rhome is a platform for the easy mangement of employees that are working remotely for the company and the associated risks in term of social security, corporate tax, and permanent establishment. ",
    q2: "de-What are the types of accounts that can be created?",
    a2: "de-There are three types of accounts: one for companies, one for its employees, and one for self-employeed persons.",
    q3: "de-Can a company invite its employees to join rhome?",
    a3: "de-Yes, for example the HR manager of the company can invite its employees to join rhome after creating the company account. An email will be sent to the employees with a link to sign up on rhome. Naturally, they can also manually sign up on the website as well.",
    q4: "de-What kind of risk profile is the rhome engine based on?",
    a4: "de-Currently, the risk a company is exposed to when following the advice of the rhome platform is minimal. However, in the future, the platform will support operating under multiple levels of risk that are individually adjustable for each company.",
    q5: "de-What is the checklist for when I create a trip?",
    a5: "de-You may use this checklist to prepare for your remote work trip! There are lots of things that you can forget or that are just plain annoying to deal with like getting a nicely priced flight or booking a coworking space. We also help with legal things such as VISA or A1 certificates and propose concrete steps to get those easily.",
    q6: "de-How quickly will you get back to us when we request assistance with a case?",
    a6: "de-One business day!",

//emplyer
    q7: "de-How much do you charge for your services?",
    a7: "de-The current pricing is a flat yearly fee for your whole company (incl. all employees you currently employ). The packages are as follows: 5.000 EUR / year if you have less than 100 employees; 7.000 EUR / year if you have between 100 and 5000 employees; 15.000 EUR / year if you have between 5000 and 20000 employees; finally, 25.000 EUR / year for large corporations.",
    q8: "de-What is the benefit of working with Rhome?",
    a8: "de-It's simple: You never have to worry about compliance anymore - we take you by your hand and show you how to safely enable remote work for your employees. On the other side, we also take your employees by their hand and help them plan their trip and remote work.",
    q9: "de-What industries do you specialize in?",
    a9: "de-We support every industry.",
    q10: "de-Do you take care of payroll and taxes for flexible employees?",
    a10: "de-Not yet - planned for Q1 of 2023.",
    q11: "de-Are employees offered benefits/perks with their employment?",
    a11: "de-We are working on adding a special perks program by the end of 2022.",

    //employee
    q12: "de-Where can I find guidance on paperwork my employer requires for my remote work trip?",
    a12: "de-We take you by your hand and show you your exact tasks to enable your remote work trip.",
    q13: "de-How will I report exception time (vacation, sick, and personal time) relevant for remote work?",
    a13: "de-We will ask you in case that is needed!",




    CompanyRole1: "de-Company Role...",
    Select1: "de-Select...",
    Select2: "de-Select country...",
    Select3: "de-Select disallowed countries...",
    txt109: "de-E.g.: How many days are your employees allowed to work remotely from another country? Which countries are no-go countries?",



  },
};

const i18n = createI18n({
  legacy: false,
  locale: "en",
  globalInjection: true,
  messages,
});


export default i18n;