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
    copy: "Copy",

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
    towards: "to",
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
    txt13_1: "Set status of this trip request to",
    txt13_2: "Delete Your Account",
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
    alreadymade: "This action was already made. Waiting for a reply.",
    uploadedfiles: "Uploaded Files",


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
    txt28_1: "Will the place of tasks performance stay in the country of the company?",
    txt29: "Is this a cross-border commute?",
    txt30: "No",
    txt31: "I don't know",
    txt32: "How many days (including vacations) have you been to",
    txt33: "How many days (including vacations) have you been in another country in the last 12 months?",
    txt34: "before in the last 12 months?",
    Back: "Back",
    txt35: "Please wait...",
    quest1:"Where will you be working?",
    ans1: "In a rented apartment",
    ans2: "In my holiday home",
    ans3: "In offices of my company",
    ans4: "In a dedicated offices/at a dedicated desk I rented there",
    ans5: "Company is paying for a co-working space",
    quest2: "Did you check with your direct line manager?",
    txt110: "Please, Enter the email address of Line Manger.",
    workingArea: "Workspace",
    lineManager: "Check with Line Manager",
    managerEmail: "Line Manager's Email",
    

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
    FileName: "Filename",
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
    ResidencyOfEmployee: "Residency of employee",
    txt43: "In total",
    Loading: "Loading",
    None: "None",
    txt44: "Trip requests in consultation",
    txt45: "In total",
    requests: "requests",
    txt46: "Approved trip requests",
    rejectedtrips: "Rejected trip requests",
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
    txt54: "Do you have a general commercial power of representation or are you a managing director?",
    txt55: "Are you in a sales role?",
    txt56: "Countries where you own property",
    txt57: "Countries you have close bonds with (e.g. family, estate, ..)",
    txt58: "Anything else we should know?",
    SaveProfile: "Save Profile",


    //src/EditProfileEmployer
    LegalCompanyName: "Legal Company Name",
    LegalCompanyAddress: "Legal Company Address (Street)",
    City: "Legal Company Address (City)",
    Industry: "Industry",
    NumberOfEmployees: "Number of Employees",
    txt59: "Are you ISO 27-001 certified?",
    txt60: "Specify your company policy towards remote work. For instance, how many days do you allow employees to work remote? Which countries are allowed?",
    txt61: "Allowed days remote",
    DisallowedCountries: "Disallowed countries",
    AllowedTimezones: "Allowed timezones",
    NoPreference: "No preference",
    txt62: "Max. Return-to-office time in hours",
    txt63: "Anything else we should know?",

    //src/EditTrip
    txt64: "Pick the date range of your trip",
    txt65: "Duration (days)",
    DestinationCountry: "Destination country",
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


    //src/ImportData
    inviteemployeeimportdata: "Or: Send the following link to your employes to register.",
    dropcsv: "Drop CSV file here or click to upload.",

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
    txt81: "Do you have a general commercial power of representation or are you a managing director?",
    txt82: "Countries where you own property",
    txt83: "Countries you have close bonds with (e.g. family, estate, ...)",
    txt84: "Thank you - this is all we need for now. Please review your input, and click submit to finish creating your account.",
    txt85: "Anything else we should know?",
    txt111: "This information remains only for rhome. We only need this information to investigate the case - nothing is passed on to the employer",
    intelectualproperty: "Will you be creating intellectual property?",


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
    companylegalentities: "Where does your company have legal entities?",

    

    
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
    RequestsOverview: "Requests Overview",

    //faq
    General: "General",
    Employer: "Employer",
    Employee: "Employee",


        //qa
    //gen
    q1: "What is rhome?",
    a1: "Rhome is a platform for the easy management of employees that are working remotely for the company and the associated risks in term of social security, corporate tax, and permanent establishment. ",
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
    tutorial: "Tutorial",
    trip: "Trip",
    calendar: "Calendar",



    
    
    CompanyRole1: "Company Role...",
    Select1: "Select...",
    Select2: "Select country...",
    Select3: "Select disallowed countries...",
    txt109: "E.g.: How many days are your employees allowed to work remotely from another country? Which countries are no-go countries?",
    

    notriprequests: "There are no trip requests and thus no statistics to show.",
    Resize: "Resize",
    UploadedFiles: "Uploaded Files",

    employeetutorial0: "Quick steps:",
    employeetutorial1: "Create a new trip below",
    employeetutorial2: "We automatically assess the request and let your employer know",
    employeetutorial3: "The employer fixes any outstanding issues and accepts your request",
    employeetutorial4: "We help you with checklists to actually plan the trip!",


  },
  de: {
    //Main Menu
    dashboard: "Dashboard",
    ImportData: "Daten importieren",
    FAQ: "FAQ",
    about: "Über uns",
    Blog: "Blog",
 
 
    //Support
    instantsupport: "Instant Support",
    Whatsapp: "Whatsapp",
 
 
    //User menu
    MyProfile: "Mein Profil",
    Pro: "Pro",
    Referrals: "Referrals",
    Billing: "Billing",
    Payments: "Zahlungen",
    Notifications: "Benachrichtigungen",
    InviteEmployee: "Mitarbeiter einladen",
    AccountSettings: "Einstellungen",
    SignOut: "Ausloggen",
    Language: "Sprache",
 
 
    //components/calendar/CalendarAppq
    Calendar: "Kalender",
    AddEvent: "Event hinzufügen",
 
 
    //components/cards/Card1
    DueDate: "Fälligkeit",
    Budget: "Budget",
 
 
    //components/cards/Card3
    AvgEarnings: "de-Avg. Earnings",
    TotalSales: "de-Total Sales",
    Connected: "de-Connected",
    Connect: "de-Connect",
 
 
    //components/custom/card/events-and-logs/Events
    Events: "Events",
    DownloadReport: "Report downloaden",
 
 
    //components/custom/card/events-and-logs/Logs
    Logs: "Logs",
 
 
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
    Status: "Status",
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
    QuickActions: "Aktionen",
    Inviteemployee: "Mitarbeiter einladen",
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
    Settings: "Einstellungen",
 
 
    //components/Folder
    Finance: "de-Finance",
 
 
    //components/highliters/CodeHighlihter
    copy: "Kopieren",
 

    //components/highliters/CodeHighlihter
    //what is it?
 
 
    //src/R_About
    txt02: "Um was geht es hier?",
    txt03: "Arbeiten von zu Hause aus ist die neue Normalität. Was während der Pandemie eine Notwendigkeit war, findet nun seinen Platz in der Welt nach der Pandemie. Während jedoch die meisten Unternehmen die Frage diskutieren, wie viel Zeit Mitarbeiter außerhalb des Büros verbringen (Hybridmodelle und vollständig remote Teams), fragen sich die Mitarbeiter, wo sie diese Zeit verbringen könnten. Könnte das Büro nicht überall sein, wenn auch ein entferntes Zuhause da wäre?",
    txt04: "Die neue Normalität brachte eine enorme Nachfrage nach mehr Flexibilität mit sich. Mitarbeiter möchten nicht nur von zu Hause aus, sondern von überall aus arbeiten. In unseren Umfragen und Interviews haben wir herausgefunden, dass Mitarbeiter sich vorstellen können, einen bestimmten Betrag ihrer variablen Vergütung gegen eine gewisse Zeit pro Jahr im Home Office einzutauschen.",
    txt05: "Wir wissen aber auch, dass Sie als Arbeitgeber es schwer haben, die Compliance-Risiken und anderen administrativen Aufwand für diese Art von Sozialleistungen zu bewältigen.",
    txt06: "Aus diesem Grund haben wir uns entschieden, rhome zu bauen - um Ihnen bei der Verwaltung dieser Aufgaben zu helfen und Ihren Mitarbeitern das rhome viel einfacher zu ermöglichen! Wir sind derzeit zwei Mitgründer – Julia als CEO und Daniel als CTO. Wenn Sie mit uns Kontakt aufnehmen möchten, zögern Sie nicht, eine E-Mail zu schreiben an ",
    or: "oder",
    txt07: "Wir freuen uns!",
 
 
    //src/R_ApproveRequest
    TripInformation: "Details zur Reise",
    Name: "Name",
    Destination: "Reiseziel",
    Days: "Tage",
    Risk: "Risiko",
    txt08: "Der Mitarbeiter reist von",
    towards: "nach",
    to: "bis",
    Amountofdays: "Anzahl an Tagen",
    TimeDifferenceToHQ: "Zeitunterschied zu HQ",
    from: "von",
    hours: "Stunden",
    txt09: "Weiteres",
    Assessment: "Assessment",
    txt10: "In diesem Abschnitt prüft rhome, ob die angeforderte Reise mit den internen Richtlinien von Ihnen als Arbeitgeber vereinbar ist. Falls Sie keine spezifischen Regeln eingegeben haben, bleiben die Bewertungen dieser Abschnitte grau. Wenn Sie bestimmte allgemeine Regeln nachträglich eingeben möchten, besuchen Sie bitte Ihr Unternehmensprofil.",
    More: "Mehr",
    InternalPolicy: "Interne Policy",
    txt11: "Corporate Tax & Permanent Establishment",
    SocialSecurity: "Social Security",
    DataSecurity: "Data Security",
    ImmigrationLaw: "Immigration Law",
    EmploymentLaw: "Employment Law",
    txt12: "Sind Sie sich sicher?",
    Issue: "Problem",
    Action: "Aktion",
    Close: "Schließen",
    Yes: "Ja",
    txt13: "Sind Sie sich sicher?",
    txt13_1: "Setze Status dieser Reiseanfrage auf",
    txt13_2: "Delete Your Account",
    Resolved: "Gelöst",
    Verdict: "Verdikt",
    txt14: "Nach den uns zur Verfügung gestellten Informationen des Mitarbeiters gehen wir davon aus, dass in der Kombination der Umstände ein hohes Gefährdungspotenzial bestehen könnte.",
    txt15: "Nach den uns von dem Mitarbeiter zur Verfügung gestellten Informationen gehen wir davon aus, dass in der Kombination der Umstände ein potenzielles Risiko bestehen könnte.",
    txt16: "Nach den uns vorliegenden Informationen gehen wir davon aus, dass diese Reise keine wesentlichen Risiken für das Unternehmen birgt.",
    Approve: "Akzeptieren",
    ConsultRhomeExperts: "rhome Experten konsultieren",
    Reject: "Ablehnen",
    IMPORTANTNOTICE: "WICHTIGE NOTIZ",
    txt17: "Rhome bietet keine Rechts- oder Steuerberatung an. Wir bewerten Risiken anhand von Informationen, die wir direkt von Mitarbeitern erhalten. Die hier genannten Empfehlungen beruhen auf einer Einschätzung unserer Rechtspartner und bedürfen je nach persönlicher Situation ggf. weiterer Prüfung.",
    alreadymade: "Diese Aktion wurde schon getätigt. Warte auf Antwort.",
    uploadedfiles: "Hochgeladene Dateien",

 
    //src/R_ApproveRequest
    AmountOfDays: "Anzahl an Tagen",
    txt18: "Checklist für Ihre Reise",
    txt19: "Die folgende Checkliste stellt sicher, dass Sie für Ihre Reise gut vorbereitet sind. Dazu gehören obligatorische Compliance-Themen, aber auch einfache Checks, ob Sie im Zielland ein gutes WLAN oder einen guten Arbeitsplatz haben.",
    txt20: "Wir empfehlen Ihnen, diese Checkliste durchzugehen!",
    txt21: "To Do - Basics [WICHTIG]",
    txt22: "To Do - Stay & Work",
    txt23: "To Do - Community & Fun",
 
 
    //src/R_CreateTrip
    txt24: "Wählen Sie den Zeitraum Ihrer Reise aus",
    txt25: "Dauer (Tage)",
    txt26: "Zielland",
    txt27: "Zielregion oder -stadt",
    txt28: "Werden Sie sich mit lokalen Kunden im Zielland treffen?",
    No: "Nein",
    txt29: "Ist dies ein Grenzübergang (grenzübergreifendes Pendeln)?",
    txt30: "Nein",
    txt31: "Ich weiß es nicht",
    txt32: "Wie viele Tage (einschließlich Urlaub) waren Sie schon in",
    txt33: "Wie viele Tage (einschließlich Urlaub) waren Sie in den letzten 12 Monaten in einem anderen Land?",
    txt34: "in den letzten 12 Monaten?",
    Back: "Zurück",
    txt35: "Warten Sie...",
    

    
 
    //src/Dashboard
    Requests: "Anfragen",
    Employees: "Mitarbeiter",
    Statistics: "Statistiken",
    WelcomeRhome: "Welcome rhome!",
    txt36: "Sie unterstützen Remote Work – das finden wir super!",
    txt37: "Laden Sie Ihr Unternehmen ein (z. B. Ihren HR Personalleiter)",
    txt38: "Geben Sie die E-Mail-Adresse Ihres Personalleiters oder Geschäftsführers ein.",
    SendInvite: "Einladung senden",
    txt39: "Hinweis: Ihr Unternehmen existiert nicht in unserer Datenbank. Sie können Reiseanfragen nur stellen, wenn Ihr Unternehmen angemeldet ist.",
    txt40: "Einladen!",
    CreateTrip: "Reiseanfrage erstellen",
    StartDate: "Anfangsdatum",
    EndDate: "Enddatum",
    Actions: "Aktionen",
    FileName: "Dateiname",
    txt41: "Sind Sie sich sicher, dass Sie diese Reiseanfrage entfernen wollen?",
    DeleteTrip: "Reiseanfrage entfernen",
    
    
    //src/DashboardEmployerListEmplo...
    InTotal: "Insgesamt",
    employees: "Mitarbeiter",
    Email: "Email",
    Nationality: "Staatsangehörigkeit",
    Residency: "Wohnsitz",
    PlaceOfEmployment: "Arbeitsort",
    Role: "Rolle",
    
    
    //src/DashboardEmployerListRequest
    txt42: "Offene Reiseanfragen",
    txt43: "Insgesamt",
    Loading: "Loading",
    None: "Nichts",
    ResidencyOfEmployee: "Wohnsitz des Arbeitnehmers",
    txt44: "Reiseanfragen in Beratung",
    txt45: "Insgesamt",
    requests: "Reiseanfragen",
    txt46: "Akzeptierte Reiseanfragen",
    rejectedtrips: "Abgelehnte Reiseanfragen",
    txt47: "Zielland",
    txt48: "Ursprungsland der Firma",
    txt49: "Diese Anfrage wird als hohes Risiko eingestuft. Finden Sie in der Checkliste heraus, warum dies der Fall ist und wie Sie das Problem beheben können:",
    here: "[klicken]",
    txt50: "Diese Anfrage wird als hohes Risiko eingestuft. Finden Sie in der Checkliste heraus, warum dies der Fall ist und wie Sie das Problem beheben können:",
    
    
    //src/EditProfileEmployee
    txt51: "Firma",
    txt52: "Staatsangehörigkeit (mehrere möglich)",
    CompanyRole: "Rolle",
    txt53: "Haben Sie Unterschriftsrechte in Ihrer Firma?",
    txt54: "Sind Sie in einer Führungsrolle? (z. B. Geschäftsführer)",
    txt55: "Sind Sie in einer Vertriebsrolle?",
    txt56: "Länder, in denen Sie Immobilien/Grundstücke besitzen",
    txt57: "Länder, zu denen Sie enge Bindungen haben (z.B. Familie, Nachlass, ..)",
    txt58: "Gibt es sonst noch etwas, das wir wissen sollten?",
    SaveProfile: "Profil speichern",
 
 
    //src/EditProfileEmployer
    LegalCompanyName: "Rechtlicher Firmenname",
    LegalCompanyAddress: "Rechtliche Firmenadresse (Straße)",
    City: "Rechtliche Firmenadresse (Stadt)",
    Industry: "Industrie",
    NumberOfEmployees: "Anzahl Mitarbeiter",
    txt59: "Sind Sie ISO 27-001 zertifiziert?",
    txt60: "Legen Sie Ihre Unternehmensrichtlinie für Remote-Arbeit fest. Wie viele Tage gestatten Sie Ihren Mitarbeitern beispielsweise, aus der Ferne zu arbeiten? Welche Länder sind erlaubt?",
    txt61: "Erlaubte Tage remote",
    DisallowedCountries: "No-go Länder",
    AllowedTimezones: "Erlaubter Zeitzonenunterschied",
    NoPreference: "Keine Präferenz",
    txt62: "max. Rückkehrzeit ins Büro in Stunden",
    txt63: "Gibt es sonst noch etwas, das wir wissen sollten?",
 
    //src/EditTrip
    txt64: "Wählen Sie den Zeitraum Ihrer Reiseanfrage aus",
    txt65: "Dauer (Tage)",
    DestinationCountry: "Zielland",
    DestinationRegion: "Zielregion",
    txt66: "Haben Sie Kundentermine im Zielland?",
    txt67: "Bleibt der Ort der Aufgabenvergabe im Land des Unternehmens?",
    txt68: "Ist dies ein Grenzübergang (grenzübergreifendes Pendeln)?",
    txt69: "Ich weiß es nicht",
    txt70: "Wie viele Tage waren Sie schon in",
    txt71: "in den letzten 12 Monaten?",
    txt72: "Wie viele Tage waren Sie in den letzten 12 Monaten in einem anderen Land?",
    Update: "Updaten",
    PleaseWait: "Warten Sie...",
    
    
    //src/Faq
    txt73: "Oft gestellte Fragen",
 
 
    //src/idontknow
    txt74: "Dieses Feature kommt bald.",
 
    //src/ImportData
    inviteemployeeimportdata: "Oder: Schicken Sie den folgenden Link an Ihre Mitarbeiter, um sich zu registrieren.",
    dropcsv: "Ziehen Sie die CSV-Datei in diesen Bereich, oder klicken Sie zum Hochladen.",

    //src/InviteEmployee
    txt75: "Laden Sie einen Mitarbeiter Ihrer Organisation ein, rhome beizutreten",
    txt76: "Nach erfolgreicher Anmeldung erscheint der Mitarbeiter in",
    txt77: "Liste von Mitarbeiter",
    
    
    //src/Onboarding_Employee
    Persona: "Persona",
    Review: "Review",
    EMail: "E-Mail",
    Password: "Passwort",
    txt78: "Firma",
    txt79: "Staatsangehörigkeit (mehrere möglich)",
    txt80: "Haben Sie Unterschriftsrechte in Ihrer Firma?",
    txt81: "Haben Sie Prokura oder sind Sie Geschäftsführer?",
    txt82: "Länder, in denen Sie Immobilien/Grundstücke besitzen",
    txt83: "Länder, zu denen Sie enge Bindungen haben (z.B. Familie, Nachlass, ..)",
    txt84: "Danke - das ist alles, was wir jetzt brauchen. Bitte überprüfen Sie Ihre Eingabe und klicken Sie auf „Senden“, um die Erstellung Ihres Kontos abzuschließen.",
    txt85: "Gibt es sonst noch etwas, das wir wissen sollten?",
    intelectualproperty: "Schaffen Sie geistiges Eigentum??",
 
 
    //src/Onboarding_Employer
    Policy: "Policy",
    txt86: "Land, in dem das Unternehmen registriert ist",
    NumberofEmployees: "Anzahl Mitarbeiter",
    txt87: "Legen Sie Ihre Unternehmensrichtlinie für Remote-Arbeit fest. Wie viele Tage gestatten Sie Ihren Mitarbeitern beispielsweise, aus der Ferne zu arbeiten? Welche Länder sind erlaubt?",
    txt88: "Anzahl erlaubter Tage remote",
    txt89: "No-go Länder",
    txt90: "max. Rückkehrzeit ins Büro in Stunden",
    txt91: "Optional: Wenn Sie spezielle Regeln oder eine interne Richtlinie bezüglich Fernarbeit aus dem Ausland haben, geben Sie diese hier an.",
    txt92: "Danke - das ist alles, was wir jetzt brauchen. Bitte überprüfen Sie Ihre Eingabe und klicken Sie auf „Senden“, um die Erstellung Ihres Kontos abzuschließen.",
    txt93: "Gibt es sonst noch etwas, das wir wissen sollten?",

 
    
    //src/Onboarding_Rhomer_iframe
    txt94: "Wohin soll es gehen?",
    txt95: "Wir helfen Ihnen bei der Reiseplanung von A bis Z.",
    txt96: "Haben Sie ein bestimmtes Ziel im Auge? Wenn nicht ... versuchen Sie Fuerteventura, Spanien!",
    txt97: "Gibt es einen bestimmten Grund? (Familie, Herkunft der Frau, ..)",
    txt98: "Wie lange planen Sie zu bleiben?",
    txt99: "Wählen Sie das Start-/Enddatum Ihrer Reise",
    txt100: "Sie möchten nach",
    for: "für",
    txt101: "Als Grund nennen Sie:",
    txt102: "Klingt nach einem guten Plan!",
    txt103: "Das vorläufige Assessment führt uns zu dem Schluss, dass weitere Informationen erforderlich sind.",
    ContinueToSignup: "Weiter zur Registrierung",
    days: "Tage",
 
    //src/ProfileEmployee
    AboutMe: "Über mich",
    LocationDetails: "Ortsdetails",
    EmploymentDetails: "Beschäftigung-Details",
    
    
    //src/ProfileEmployer
    CompanyDetails: "Details zur Firma",
    CompanyRules: "Firmenregeln",
    txt104: "Über die Firma",
 
    //src/Statistics
    txt105: "Gesamtzahl der Mitarbeiter und Tage pro Land",
    TotalEmployees: "Gesamtzahl an Mitarbeitern",
    TotalDays: "Gesamtzahl an Tagen",
    txt106: "Gesamtzahl an Mitarbeiter",
 
 
    //src/Trip
    txt107: "Super - es sieht so aus, als wäre Ihre Reiseanfrage genehmigt worden!",
    txt108: "Der Arbeitgeber wurde benachrichtigt",


    //src/layout/footer/Footer
    Support: "Support",
    Home: "Home",
    Consultation: "Consultation",
    Dashboard: "Dashboard",
    AboutUs: "Über uns",
    TripRequests: "Reiseanfragen",
    FAQs: "FAQ",
    RequestsOverview: "Reiseanfragen",


    //faq
    General: "Allgemein",
    Employer: "Arbeitgeber",
    Employee: "Arbeitnehmer",

    //qa
    //gen
    q1: "Was ist rhome?",
    a1: "Rhome ist eine Plattform zur einfachen Verwaltung von Mitarbeitern, die remote für das Unternehmen arbeiten, und den damit verbundenen Risiken in Bezug auf Sozialversicherung, Körperschaftssteuer und Betriebsstätte.",
    q2: "Welche Arten von Konten können erstellt werden?",
    a2: "Es gibt drei Arten von Konten: eines für Unternehmen, eines für seine Mitarbeiter und eines für Selbständige.",
    q3: "Kann ein Unternehmen seine Mitarbeiter zu rhome einladen?",
    a3: "Ja, zum Beispiel kann der Personalleiter des Unternehmens seine Mitarbeiter einladen, rhome beizutreten, nachdem er das Unternehmenskonto erstellt hat. Eine E-Mail mit einem Link zur Anmeldung bei rhome wird an die Mitarbeiter gesendet. Natürlich können sie sich auch manuell auf der Website anmelden.",
    q4: "Auf welchem Risikoprofil basiert die Rhome-Engine?",
    a4: "Derzeit ist das Risiko, dem ein Unternehmen ausgesetzt ist, wenn es den Ratschlägen der rhome-Plattform folgt, minimal. In Zukunft wird die Plattform jedoch den Betrieb unter mehreren Risikostufen unterstützen, die für jedes Unternehmen individuell einstellbar sind.",
    q5: "Wozu dient die Checkliste, wenn ich einen Reiseantrag stelle?",
    a5: "Mit dieser Checkliste können Sie sich auf Ihre Remote-Arbeitsreise vorbereiten! Es gibt viele Dinge, die Sie vergessen können oder die einfach nur lästig sind, wie zum Beispiel einen günstigen Flug zu bekommen oder einen Coworking Space zu buchen. Wir helfen auch bei rechtlichen Dingen wie VISA oder A1-Bescheinigungen und schlagen konkrete Schritte vor, um diese einfach zu bekommen.",
    q6: "Wie schnell melden Sie sich bei uns, wenn wir Unterstützung bei einem Fall anfordern?",
    a6: "Ein Business-Tag!",

//emplyer
    q7: "Was ist das Pricing?",
    a7: "Der aktuelle Preis ist eine pauschale Jahresgebühr für Ihr gesamtes Unternehmen (inkl. aller Mitarbeiter, die Sie derzeit beschäftigen). Die Pakete sind wie folgt: 5.000 EUR / Jahr, wenn Sie weniger als 100 Mitarbeiter haben; 7.000 EUR / Jahr bei 100 bis 5.000 Mitarbeitern; 15.000 EUR / Jahr bei 5.000 bis 20.000 Mitarbeitern; schließlich 25.000 EUR / Jahr für große Unternehmen.",
    q8: "Was ist der Vorteil einer Zusammenarbeit mit Rhome?",
    a8: "Ganz einfach: Sie müssen sich nie mehr um Compliance kümmern – wir nehmen Sie an die Hand und zeigen Ihnen, wie Sie Remote Work für Ihre Mitarbeiter sicher ermöglichen. Auf der anderen Seite nehmen wir auch Ihre Mitarbeiter an die Hand und helfen ihnen bei der Reiseplanung und Remote-Arbeit.",
    q9: "Auf welche Branchen sind Sie spezialisiert?",
    a9: "Wir unterstützen jede Branche.",
    q10: "Kümmern Sie sich um die Lohn- und Gehaltsabrechnung für flexible Mitarbeiter?",
    a10: "Noch nicht - geplant für Q1 2023.",
    q11: "Werden den Mitarbeitern Vorteile/Vergünstigungen im Zusammenhang mit ihrer Beschäftigung angeboten? (also: Employee Benefits/Perks)",
    a11: "Wir arbeiten daran, bis Anfang 2023 ein spezielles Vergünstigungsprogramm hinzuzufügen.",

    //employee
    q12: "Wo finde ich Anleitungen zu den Unterlagen, die mein Arbeitgeber für meinen Reiseantrag benötigt?",
    a12: "Wir nehmen Sie mittels der Plattform an die Hand und zeigen Ihnen Ihre genauen Aufgaben, um Ihren Reisenantrag zu ermöglichen.",
    q13: "Wie melde ich Ausnahmezeiten (Urlaub, Krankheit und persönliche Zeit), die für meinen Reiseantrag relevant sind?",
    a13: "Wir werden Sie bei Bedarf fragen!",
    tutorial: "Lernprogramm",
    trip: "Reise",
    calendar: "Kalender",



    CompanyRole1: "Rolle in der Firma...",
    Select1: "Auswählen...",
    Select2: "Land auswählen...",
    Select3: "No-go Länder auswählen...",
    txt109: "Bsp.: Wie viele Tage dürfen Ihre Mitarbeiter von einem anderen Land aus remote arbeiten? Welche Länder sind No-Go-Länder?",



    notriprequests: "Es existieren noch keine Reiseanfragen.",
    Resize: "Größe ändern",
    UploadedFiles: "Hochgeladene Dateien",

    employeetutorial0: "Schnelle Schritte:",
    employeetutorial1: "Erstellen Sie eine neue Reiseanfrage mittels des Buttons unten",
    employeetutorial2: "Wir prüfen den Antrag automatisch und informieren Ihren Arbeitgeber",
    employeetutorial3: "Der Arbeitgeber behebt alle offenen Probleme und akzeptiert Ihre Anfrage",
    employeetutorial4: "Wir helfen Ihnen mit Checklisten, die Reise tatsächlich zu planen!",


  },
};

const i18n = createI18n({
  legacy: false,
  locale: "en",
  globalInjection: true,
  messages,
});


export default i18n;
