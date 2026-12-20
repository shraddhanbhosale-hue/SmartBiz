
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const AppSettingsContext = createContext(null);

const translations = {
  English: {
    // Navigation
    Dashboard: "Dashboard",
    Products: "Products",
    Inventory: "Inventory",
    Purchases: "Purchases",
    Sales: "Sales",
    Reports: "Reports",
    Notifications: "Notifications",
    "AI Assistant": "AI Assistant",
    Settings: "Settings",
    "MAIN MENU": "MAIN MENU",
    "Business Management System": "Business Management System",
    "Welcome back! Here's your business overview.": "Welcome back! Here's your business overview.",
    "Search...": "Search...",
    "Account Settings": "Account Settings",
    Logout: "Logout",

    // Settings
    "Business Information": "Business Information",
    "User Profile": "User Profile",
    Language: "Language",
    Appearance: "Appearance",
    "Enable Notifications": "Enable Notifications",
    "Low Stock Alerts": "Low Stock Alerts",
    "Sales Alerts": "Sales Alerts",
    "Save Settings": "Save Settings",
    "Settings saved successfully!": "Settings saved successfully!",
    "Business Name": "Business Name",
    "Business Phone": "Business Phone",
    "Business Address": "Business Address",
    "Owner Name": "Owner Name",
    "Google Account Email": "Google Account Email",
    Theme: "Theme",
    Light: "Light",
    Dark: "Dark",
    English: "English",
    Marathi: "Marathi",
    "Manage your shop details.": "Manage your shop details.",
    "Your account information.": "Your account information.",
    "Choose your preferred language.": "Choose your preferred language.",
    "Application Language": "Application Language",
    "Customize how SmartBiz looks.": "Customize how SmartBiz looks.",
    "Choose which alerts you want to receive.": "Choose which alerts you want to receive.",
    "Turn application notifications on or off.": "Turn application notifications on or off.",
    "Get notified when product stock is low.": "Get notified when product stock is low.",
    "Get notified when a sale is recorded.": "Get notified when a sale is recorded.",
    "Enter business name": "Enter business name",
    "Enter phone number": "Enter phone number",
    "Enter business address": "Enter business address",
    "Enter owner name": "Enter owner name",
    "Enter email address": "Enter email address",

    // Dashboard
    "Business Overview": "Business Overview",
    "Welcome to your SmartBiz dashboard.": "Welcome to your SmartBiz dashboard.",
    "Total Products": "Total Products",
    "Total Stock": "Total Stock",
    "Today's Sales": "Today's Sales",
    "Low Stock": "Low Stock",
    "Your Products": "Your Products",
    SKU: "SKU",
    "Selling Price": "Selling Price",
    "Available Stock": "Available Stock",

    // Products
    "Product Management": "Product Management",
    "Manage your products, prices and stock levels.": "Manage your products, prices and stock levels.",
    "Add Product": "Add Product",
    "Low Stock Items": "Low Stock Items",
    "Search products by name, SKU or category...": "Search products by name, SKU or category...",
    products: "products",
    "Unable to load products. Please try again.": "Unable to load products. Please try again.",
    "Unable to save product.": "Unable to save product.",
    "Are you sure you want to delete this product?": "Are you sure you want to delete this product?",
    "Unable to delete product. It may have existing transactions.": "Unable to delete product. It may have existing transactions.",
    "Edit Product": "Edit Product",
    "Add New Product": "Add New Product",
    "Enter your product details below.": "Enter your product details below.",
    "Product Name": "Product Name",
    "Enter product name": "Enter product name",
    "Enter SKU": "Enter SKU",
    "Purchase Price": "Purchase Price",
    "Current Stock": "Current Stock",
    "Minimum Stock": "Minimum Stock",
    Cancel: "Cancel",
    "Update Product": "Update Product",
    "Save Product": "Save Product",
    "All Products": "All Products",
    "Your complete product list.": "Your complete product list.",
    Product: "Product",
    Stock: "Stock",
    Status: "Status",
    Actions: "Actions",
    "Loading products...": "Loading products...",
    Uncategorized: "Uncategorized",
    "In Stock": "In Stock",
    Edit: "Edit",
    Delete: "Delete",
    "No products found.": "No products found.",

    // Inventory
    "Inventory Management": "Inventory Management",
    "Monitor and manage your available stock.": "Monitor and manage your available stock.",
    Refresh: "Refresh",
    "Total Stock Units": "Total Stock Units",
    "Low Stock Products": "Low Stock Products",
    "Update Stock": "Update Stock",
    "Record incoming or outgoing stock.": "Record incoming or outgoing stock.",
    "Select Product": "Select Product",
    "Choose product": "Choose product",
    "Movement Type": "Movement Type",
    "Stock IN": "Stock IN",
    "Stock OUT": "Stock OUT",
    Quantity: "Quantity",
    "Enter quantity": "Enter quantity",
    Notes: "Notes",
    "Optional notes": "Optional notes",
    "Updating...": "Updating...",
    "Current Inventory": "Current Inventory",
    "View available stock for every product.": "View available stock for every product.",
    "Search products...": "Search products...",
    "Loading inventory...": "Loading inventory...",
    Type: "Type",
    "Stock Movement History": "Stock Movement History",
    "Track incoming and outgoing stock records.": "Track incoming and outgoing stock records.",
    "No stock movements recorded yet.": "No stock movements recorded yet.",
    "Please select a product and enter a valid quantity.": "Please select a product and enter a valid quantity.",
    "Stock added successfully.": "Stock added successfully.",
    "Stock removed successfully.": "Stock removed successfully.",
    "Unable to update stock. Please check the entered details.": "Unable to update stock. Please check the entered details.",
    "Unable to load inventory. Please try again.": "Unable to load inventory. Please try again.",

    // Purchases
    "Record products purchased from suppliers.": "Record products purchased from suppliers.",
    "Supplier Name": "Supplier Name",
    "Invoice Number": "Invoice Number",
    "Add Purchase": "Add Purchase",
    "Purchase History": "Purchase History",
    Invoice: "Invoice",
    Supplier: "Supplier",
    Date: "Date",
    "Total Amount": "Total Amount",
    "No purchases found.": "No purchases found.",
    "Unable to load purchase data.": "Unable to load purchase data.",
    "Purchase could not be saved. Check the backend API.": "Purchase could not be saved. Check the backend API.",

    // Sales
    "Sales & Billing": "Sales & Billing",
    "Create customer bills and manage sales transactions.": "Create customer bills and manage sales transactions.",
    "Total Sales Records": "Total Sales Records",
    "Create New Sale": "Create New Sale",
    "Customer Name (Optional)": "Customer Name (Optional)",
    Cash: "Cash",
    Card: "Card",
    Other: "Other",
    "Bill Summary": "Bill Summary",
    "Unit Price": "Unit Price",
    "Processing...": "Processing...",
    "Complete Sale": "Complete Sale",
    "Recent Sales": "Recent Sales",
    Customer: "Customer",
    Payment: "Payment",
    "No sales recorded yet.": "No sales recorded yet.",
    "Walk-in Customer": "Walk-in Customer",
    "Loading sales data...": "Loading sales data...",
    "Unable to load sales data. Please refresh.": "Unable to load sales data. Please refresh.",
    "Please select a product.": "Please select a product.",
    "Please enter a valid quantity.": "Please enter a valid quantity.",
    "Insufficient stock available.": "Insufficient stock available.",
    "Sale completed successfully!": "Sale completed successfully!",
    "Unable to complete sale. Please try again.": "Unable to complete sale. Please try again.",

    // Reports
    "Business Reports": "Business Reports",
    "Analyze sales, purchases, and profit trends.": "Analyze sales, purchases, and profit trends.",
    "Sales Report": "Sales Report",
    "Purchase Report": "Purchase Report",
    "Profit & Loss": "Profit & Loss",
    "From Date": "From Date",
    "To Date": "To Date",
    "Export CSV": "Export CSV",
    "Export PDF": "Export PDF",
    "Total Revenue": "Total Revenue",
    "Net Profit": "Net Profit",

    // Notifications
    "Notifications & Alerts": "Notifications & Alerts",
    "View low stock, sales, and system alerts.": "View low stock, sales, and system alerts.",
    "Mark all as read": "Mark all as read",
    "Clear all": "Clear all",
    Unread: "Unread",
    Read: "Read",
    "No notifications yet.": "No notifications yet.",

    // AI Assistant
    "SmartBiz AI Assistant": "SmartBiz AI Assistant",
    "Your intelligent business assistant.": "Your intelligent business assistant.",
    You: "You",
    "Thinking...": "Thinking...",
    "Suggested Questions": "Suggested Questions",
    "Ask anything about your business...": "Ask anything about your business...",
    Send: "Send",
    "SmartBiz AI uses your business records to answer questions.": "SmartBiz AI uses your business records to answer questions.",
    "I couldn't find an answer. Please try again.": "I couldn't find an answer. Please try again.",
    "Unable to connect to SmartBiz AI Assistant. Please try again.": "Unable to connect to SmartBiz AI Assistant. Please try again.",
    "Please log in to use the SmartBiz AI Assistant.": "Please log in to use the SmartBiz AI Assistant.",
    "AI service is not configured. Please check the backend API settings.": "AI service is not configured. Please check the backend API settings."
  },

  Marathi: {
    // Navigation
    Dashboard: "डॅशबोर्ड",
    Products: "उत्पादने",
    Inventory: "साठा",
    Purchases: "खरेदी",
    Sales: "विक्री",
    Reports: "अहवाल",
    Notifications: "सूचना",
    "AI Assistant": "AI सहाय्यक",
    Settings: "सेटिंग्ज",
    "MAIN MENU": "मुख्य मेनू",
    "Business Management System": "व्यवसाय व्यवस्थापन प्रणाली",
    "Welcome back! Here's your business overview.": "पुन्हा स्वागत आहे! येथे तुमच्या व्यवसायाचा आढावा आहे.",
    "Search...": "शोधा...",
    "Account Settings": "खाते सेटिंग्ज",
    Logout: "लॉग आउट",

    // Settings
    "Business Information": "व्यवसायाची माहिती",
    "User Profile": "वापरकर्ता प्रोफाइल",
    Language: "भाषा",
    Appearance: "दिसण्याची पद्धत",
    "Enable Notifications": "सूचना सुरू करा",
    "Low Stock Alerts": "कमी साठ्याच्या सूचना",
    "Sales Alerts": "विक्रीच्या सूचना",
    "Save Settings": "सेटिंग्ज जतन करा",
    "Settings saved successfully!": "सेटिंग्ज यशस्वीरित्या जतन झाल्या!",
    "Business Name": "व्यवसायाचे नाव",
    "Business Phone": "व्यवसायाचा फोन नंबर",
    "Business Address": "व्यवसायाचा पत्ता",
    "Owner Name": "मालकाचे नाव",
    "Google Account Email": "Google खात्याचा ईमेल",
    Theme: "थीम",
    Light: "लाईट",
    Dark: "डार्क",
    English: "इंग्रजी",
    Marathi: "मराठी",
    "Manage your shop details.": "तुमच्या दुकानाची माहिती व्यवस्थापित करा.",
    "Your account information.": "तुमच्या खात्याची माहिती.",
    "Choose your preferred language.": "तुमची आवडती भाषा निवडा.",
    "Application Language": "अ‍ॅप्लिकेशनची भाषा",
    "Customize how SmartBiz looks.": "SmartBiz चे स्वरूप बदला.",
    "Choose which alerts you want to receive.": "तुम्हाला कोणत्या सूचना हव्या आहेत ते निवडा.",
    "Turn application notifications on or off.": "अ‍ॅप्लिकेशनच्या सूचना सुरू किंवा बंद करा.",
    "Get notified when product stock is low.": "उत्पादनांचा साठा कमी झाल्यावर सूचना मिळवा.",
    "Get notified when a sale is recorded.": "विक्रीची नोंद झाल्यावर सूचना मिळवा.",
    "Enter business name": "व्यवसायाचे नाव लिहा",
    "Enter phone number": "फोन नंबर लिहा",
    "Enter business address": "व्यवसायाचा पत्ता लिहा",
    "Enter owner name": "मालकाचे नाव लिहा",
    "Enter email address": "ईमेल पत्ता लिहा",

    // Dashboard
    "Business Overview": "व्यवसायाचा आढावा",
    "Welcome to your SmartBiz dashboard.": "तुमच्या SmartBiz डॅशबोर्डमध्ये स्वागत आहे.",
    "Total Products": "एकूण उत्पादने",
    "Total Stock": "एकूण साठा",
    "Today's Sales": "आजची विक्री",
    "Low Stock": "कमी साठा",
    "Your Products": "तुमची उत्पादने",
    SKU: "एसकेयू",
    "Selling Price": "विक्री किंमत",
    "Available Stock": "उपलब्ध साठा",

    // Products
    "Product Management": "उत्पादन व्यवस्थापन",
    "Manage your products, prices and stock levels.": "तुमची उत्पादने, किंमती आणि साठ्याची पातळी व्यवस्थापित करा.",
    "Add Product": "उत्पादन जोडा",
    "Low Stock Items": "कमी साठा असलेली उत्पादने",
    "Search products by name, SKU or category...": "नाव, SKU किंवा श्रेणीनुसार उत्पादने शोधा...",
    products: "उत्पादने",
    "Unable to load products. Please try again.": "उत्पादने लोड करता आली नाहीत. कृपया पुन्हा प्रयत्न करा.",
    "Unable to save product.": "उत्पादन सेव्ह करता आले नाही.",
    "Are you sure you want to delete this product?": "तुम्हाला हे उत्पादन हटवायचे आहे का?",
    "Unable to delete product. It may have existing transactions.": "उत्पादन हटवता आले नाही. या उत्पादनाशी संबंधित व्यवहार असू शकतात.",
    "Edit Product": "उत्पादन संपादित करा",
    "Add New Product": "नवीन उत्पादन जोडा",
    "Enter your product details below.": "खाली उत्पादनाची माहिती भरा.",
    "Product Name": "उत्पादनाचे नाव",
    "Enter product name": "उत्पादनाचे नाव लिहा",
    "Enter SKU": "SKU लिहा",
    "Purchase Price": "खरेदी किंमत",
    "Current Stock": "सध्याचा साठा",
    "Minimum Stock": "किमान साठा",
    Cancel: "रद्द करा",
    "Update Product": "उत्पादन अपडेट करा",
    "Save Product": "उत्पादन सेव्ह करा",
    "All Products": "सर्व उत्पादने",
    "Your complete product list.": "तुमच्या सर्व उत्पादनांची यादी.",
    Product: "उत्पादन",
    Stock: "साठा",
    Status: "स्थिती",
    Actions: "कृती",
    "Loading products...": "उत्पादने लोड होत आहेत...",
    Uncategorized: "श्रेणी नसलेले",
    "In Stock": "साठा उपलब्ध",
    Edit: "संपादित करा",
    Delete: "हटवा",
    "No products found.": "कोणतीही उत्पादने आढळली नाहीत.",

    // Inventory
    "Inventory Management": "साठा व्यवस्थापन",
    "Monitor and manage your available stock.": "तुमचा उपलब्ध साठा तपासा आणि व्यवस्थापित करा.",
    Refresh: "रिफ्रेश करा",
    "Total Stock Units": "एकूण साठा",
    "Low Stock Products": "कमी साठा असलेली उत्पादने",
    "Update Stock": "साठा अपडेट करा",
    "Record incoming or outgoing stock.": "जमा किंवा कमी झालेल्या साठ्याची नोंद करा.",
    "Select Product": "उत्पादन निवडा",
    "Choose product": "उत्पादन निवडा",
    "Movement Type": "हालचालीचा प्रकार",
    "Stock IN": "साठा जमा",
    "Stock OUT": "साठा कमी",
    Quantity: "प्रमाण",
    "Enter quantity": "प्रमाण लिहा",
    Notes: "नोंदी",
    "Optional notes": "ऐच्छिक नोंदी",
    "Updating...": "अपडेट होत आहे...",
    "Current Inventory": "सध्याचा साठा",
    "View available stock for every product.": "प्रत्येक उत्पादनाचा उपलब्ध साठा पहा.",
    "Search products...": "उत्पादने शोधा...",
    "Loading inventory...": "साठ्याची माहिती लोड होत आहे...",
    Type: "प्रकार",
    "Stock Movement History": "साठा हालचालींचा इतिहास",
    "Track incoming and outgoing stock records.": "साठा जमा आणि कमी झाल्याच्या नोंदी पहा.",
    "No stock movements recorded yet.": "अद्याप साठा हालचालींची नोंद नाही.",
    "Please select a product and enter a valid quantity.": "कृपया उत्पादन निवडा आणि योग्य प्रमाण टाका.",
    "Stock added successfully.": "साठा यशस्वीरित्या जमा झाला.",
    "Stock removed successfully.": "साठा यशस्वीरित्या कमी झाला.",
    "Unable to update stock. Please check the entered details.": "साठा अपडेट करता आला नाही. कृपया माहिती तपासा.",
    "Unable to load inventory. Please try again.": "साठ्याची माहिती लोड करता आली नाही. कृपया पुन्हा प्रयत्न करा.",

    // Purchases
    "Record products purchased from suppliers.": "पुरवठादारांकडून खरेदी केलेल्या उत्पादनांची नोंद करा.",
    "Supplier Name": "पुरवठादाराचे नाव",
    "Invoice Number": "इनव्हॉइस क्रमांक",
    "Add Purchase": "खरेदी जोडा",
    "Purchase History": "खरेदीचा इतिहास",
    Invoice: "इनव्हॉइस",
    Supplier: "पुरवठादार",
    Date: "दिनांक",
    "Total Amount": "एकूण रक्कम",
    "No purchases found.": "कोणत्याही खरेदीच्या नोंदी आढळल्या नाहीत.",
    "Unable to load purchase data.": "खरेदीची माहिती लोड करता आली नाही.",
    "Purchase could not be saved. Check the backend API.": "खरेदी सेव्ह करता आली नाही. कृपया Backend API तपासा.",

    // Sales
    "Sales & Billing": "विक्री आणि बिलिंग",
    "Create customer bills and manage sales transactions.": "ग्राहकांची बिले तयार करा आणि विक्रीचे व्यवहार व्यवस्थापित करा.",
    "Total Sales Records": "विक्रीच्या एकूण नोंदी",
    "Create New Sale": "नवीन विक्री तयार करा",
    "Customer Name (Optional)": "ग्राहकाचे नाव (ऐच्छिक)",
    Cash: "रोख",
    Card: "कार्ड",
    Other: "इतर",
    "Bill Summary": "बिलाचा तपशील",
    "Unit Price": "प्रति नग किंमत",
    "Processing...": "प्रक्रिया सुरू आहे...",
    "Complete Sale": "विक्री पूर्ण करा",
    "Recent Sales": "अलीकडील विक्री",
    Customer: "ग्राहक",
    Payment: "पेमेंट",
    "No sales recorded yet.": "अद्याप विक्रीची नोंद नाही.",
    "Walk-in Customer": "थेट आलेला ग्राहक",
    "Loading sales data...": "विक्रीची माहिती लोड होत आहे...",
    "Unable to load sales data. Please refresh.": "विक्रीची माहिती लोड करता आली नाही. कृपया रिफ्रेश करा.",
    "Please select a product.": "कृपया उत्पादन निवडा.",
    "Please enter a valid quantity.": "कृपया योग्य प्रमाण टाका.",
    "Insufficient stock available.": "पुरेसा साठा उपलब्ध नाही.",
    "Sale completed successfully!": "विक्री यशस्वीरित्या पूर्ण झाली!",
    "Unable to complete sale. Please try again.": "विक्री पूर्ण करता आली नाही. कृपया पुन्हा प्रयत्न करा.",

    // Reports
    "Business Reports": "व्यवसाय अहवाल",
    "Analyze sales, purchases, and profit trends.": "विक्री, खरेदी आणि नफ्याचा कल तपासा.",
    "Sales Report": "विक्री अहवाल",
    "Purchase Report": "खरेदी अहवाल",
    "Profit & Loss": "नफा आणि तोटा",
    "From Date": "पासून तारीख",
    "To Date": "पर्यंत तारीख",
    "Export CSV": "CSV निर्यात करा",
    "Export PDF": "PDF निर्यात करा",
    "Total Revenue": "एकूण उत्पन्न",
    "Net Profit": "निव्वळ नफा",

    // Notifications
    "Notifications & Alerts": "सूचना आणि अलर्ट",
    "View low stock, sales, and system alerts.": "कमी साठा, विक्री आणि सिस्टम सूचना पहा.",
    "Mark all as read": "सर्व वाचलेले म्हणून चिन्हांकित करा",
    "Clear all": "सर्व हटवा",
    Unread: "न वाचलेले",
    Read: "वाचलेले",
    "No notifications yet.": "अद्याप कोणत्याही सूचना नाहीत.",

    // AI Assistant
    "SmartBiz AI Assistant": "SmartBiz AI सहाय्यक",
    "Your intelligent business assistant.": "तुमचा बुद्धिमान व्यवसाय सहाय्यक.",
    You: "तुम्ही",
    "Thinking...": "विचार करत आहे...",
    "Suggested Questions": "सुचवलेले प्रश्न",
    "Ask anything about your business...": "तुमच्या व्यवसायाबद्दल काहीही विचारा...",
    Send: "पाठवा",
    "SmartBiz AI uses your business records to answer questions.": "SmartBiz AI तुमच्या व्यवसायाच्या नोंदी वापरून प्रश्नांची उत्तरे देतो.",
    "I couldn't find an answer. Please try again.": "उत्तर मिळाले नाही. कृपया पुन्हा प्रयत्न करा.",
    "Unable to connect to SmartBiz AI Assistant. Please try again.": "SmartBiz AI सहाय्यकाशी संपर्क होऊ शकला नाही. पुन्हा प्रयत्न करा.",
    "Please log in to use the SmartBiz AI Assistant.": "SmartBiz AI सहाय्यक वापरण्यासाठी लॉग इन करा.",
    "AI service is not configured. Please check the backend API settings.": "AI सेवा सेट केलेली नाही. कृपया Backend API सेटिंग्ज तपासा.", 

        // Notifications
    "Notifications & Alerts": "सूचना आणि अलर्ट",
    "View low stock, sales, and system alerts.": "कमी साठा, विक्री आणि सिस्टम सूचना पहा.",
    "Mark all as read": "सर्व वाचलेले म्हणून चिन्हांकित करा",
    "Clear all": "सर्व हटवा",
    Unread: "न वाचलेले",
    Read: "वाचलेले",
    "No notifications yet": "अद्याप कोणत्याही सूचना नाहीत",
    "No notifications yet.": "अद्याप कोणत्याही सूचना नाहीत.",
    "Your shop alerts will appear here.": "तुमच्या दुकानाचे अलर्ट येथे दिसतील."


  }
};

const getSavedSettings = () => {
  const defaults = {
    theme: "Light",
    language: "English"
  };

  try {
    const saved = JSON.parse(
      localStorage.getItem("smartbiz_settings") || "{}"
    );

    return {
      ...defaults,
      ...saved,
      language: saved.language === "Marathi" ? "Marathi" : "English",
      theme: saved.theme === "Dark" ? "Dark" : "Light"
    };
  } catch {
    return defaults;
  }
};

export function AppSettingsProvider({ children }) {
  const [settings, setSettings] = useState(getSavedSettings);

  useEffect(() => {
    document.documentElement.dataset.theme =
      settings.theme === "Dark" ? "dark" : "light";

    document.documentElement.lang =
      settings.language === "Marathi" ? "mr" : "en";

    document.body.classList.toggle(
      "dark-theme",
      settings.theme === "Dark"
    );
  }, [settings.theme, settings.language]);

  const updateSetting = (field, value) => {
    setSettings((previous) => {
      const updated = {
        ...previous,
        [field]: value
      };

      localStorage.setItem(
        "smartbiz_settings",
        JSON.stringify(updated)
      );

      return updated;
    });
  };

  const t = (text) => {
    return translations[settings.language]?.[text] || text;
  };

  return (
    <AppSettingsContext.Provider
      value={{
        settings,
        updateSetting,
        t
      }}
    >
      {children}
    </AppSettingsContext.Provider>
  );
}

export function useAppSettings() {
  const context = useContext(AppSettingsContext);

  if (!context) {
    throw new Error(
      "useAppSettings must be used inside AppSettingsProvider"
    );
  }

  return context;
}
