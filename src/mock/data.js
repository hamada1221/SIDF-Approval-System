import contractOffImg from '../assets/contract_off.png';
import contractOnImg from '../assets/contract_on.png';
import flightOffImg from '../assets/flight_takeoff.png';
import flightOnImg from '../assets/flight_takeon.png';

const contractIcons = { on: contractOnImg, off: contractOffImg };
const flightIcons = { on: flightOnImg, off: flightOffImg };

export const requestsList = [
  {
    id: "PO 4500001001",
    type: "PR",
    typeLabel: "PR for Maintenance Tools",
    requester: "Gowdru Narappa Harsha",
    description: "Lorem ipsum dolor sit amet ..",
    time: "12:48PM",
    priority: "Critical",
    statusColor: "bg-purple-600",
    icon: contractIcons,
    isActive: true,
    isUnread: true,
    group: "Today"
  },
  {
    id: "PR 1000001145",
    type: "PR",
    typeLabel: "PR for Maintenance Tools",
    requester: "Hussain Almosa",
    description: "Lorem ipsum dolor sit amet ..",
    time: "12:48PM",
    priority: "Normal",
    statusColor: "bg-yellow-400",
    icon: contractIcons,
    isActive: false,
    isUnread: false,
    group: "Today"
  },
  {
    id: "LR 87734682",
    type: "LR",
    typeLabel: "Time Off Request for Ma...",
    requester: "Manar Alturki",
    description: "SIRC annual Leave Type",
    time: "12:48PM",
    priority: "Normal",
    statusColor: "bg-yellow-400",
    icon: contractIcons,
    isActive: false,
    isUnread: false,
    group: "Today"
  },
  {
    id: "TVL 87734683",
    type: "TVL",
    typeLabel: "PR for E-Waste System",
    requester: "Hussain Almosa",
    description: "Lorem ipsum dolor sit amet ..",
    time: "12:48PM",
    priority: "High",
    statusColor: "bg-red-500",
    icon: flightIcons,
    isActive: false,
    isUnread: true,
    group: "Yesterday"
  },
  {
    id: "PR 87734682",
    type: "PR",
    typeLabel: "PR for Glass Recycling",
    requester: "Manar Alturki",
    description: "Lorem ipsum dolor sit amet ..",
    time: "12:48PM",
    priority: "Normal",
    statusColor: "bg-yellow-400",
    icon: contractIcons,
    isActive: false,
    group: "Yesterday"
  },
  {
    id: "PR 87734682_2",
    type: "PR",
    typeLabel: "PR for Glass Recycling",
    requester: "Manar Alturki",
    description: "Lorem ipsum dolor sit amet ..",
    time: "12:48PM",
    priority: "Normal",
    statusColor: "bg-yellow-400",
    icon: contractIcons,
    isActive: false,
    isUnread: true,
    group: "Yesterday"
  },
  {
    id: "TVL 19283746",
    type: "TVL",
    typeLabel: "Business Trip to Dubai",
    requester: "Fahad Alsuwailem",
    description: "Annual tech conference stay",
    time: "09:15AM",
    priority: "Normal",
    statusColor: "bg-yellow-400",
    icon: flightIcons,
    isActive: false,
    isUnread: false,
    group: "Last 7 Days"
  },
  {
    id: "PO 987654321",
    type: "PO",
    typeLabel: "Software License Renewal",
    requester: "Sara Alshammari",
    description: "Microsoft Office 365 E5",
    time: "10:30AM",
    priority: "High",
    statusColor: "bg-red-500",
    icon: contractIcons,
    isActive: false,
    isUnread: true,
    group: "Last 7 Days"
  },
  {
    id: "PR 11223344",
    type: "PR",
    typeLabel: "PR for Server Hardware",
    requester: "Mohammed Ali",
    description: "Procurement of 5 Dell racks",
    time: "01:20PM",
    priority: "Critical",
    statusColor: "bg-purple-600",
    icon: contractIcons,
    isActive: false,
    isUnread: false,
    group: "Last 7 Days"
  },
  {
    id: "LR 55667788",
    type: "LR",
    typeLabel: "Sick Leave Request",
    requester: "Khalid Abdullah",
    description: "Medical exemption attached",
    time: "08:00AM",
    priority: "Normal",
    statusColor: "bg-yellow-400",
    icon: contractIcons,
    isActive: false,
    isUnread: true,
    group: "Last Month"
  },
  {
    id: "PO 33445566",
    type: "PO",
    typeLabel: "Catering Services Q3",
    requester: "Noura Alqahtani",
    description: "Monthly staff catering",
    time: "11:45AM",
    priority: "Normal",
    statusColor: "bg-yellow-400",
    icon: contractIcons,
    isActive: false,
    isUnread: false,
    group: "Last Month"
  }
];

export const purchaseOrderDetails = {
  header: {
    type: "Purchase Order",
    title: "Purchase Requisition for Approval #1000001145",
    createdOn: "Oct 24 2023, 1:46 PM",
    status: "Ready",
    priority: "Critical",
    statusColor: "bg-purple-600"
  },
  approvers: [
    {
      role: "Procurement Director",
      name: "Mejdal Alqahtani",
      status: "In Approval",
      statusType: "warning"
    },
    {
      role: "EVP-Shared Services",
      name: "Abdulrahman AlObayed",
      status: "Approved",
      statusType: "success"
    },
    {
      role: "Approver Level",
      name: "Approver Name",
      status: "Reject",
      statusType: "danger",
      hasComment: true
    }
  ],
  fields: [
    { label: "PO Number", value: "4500001001" },
    { label: "Company Code", value: "KaarTech" },
    { label: "PO Creation Date", value: "17.10.2023" },
    { label: "Total Order Value", value: "95,000.00 SAR\n(incl. Tax)" },
    { label: "Total Allocated Budget", value: "100,000.00 SAR" },
    { label: "PO Creation Date", value: "100.000.00 SAR\n(incl. this Pur. doc)" },
    { label: "Procurement Type", value: "Single Source" },
    { label: "Supplier", value: "Sakura Factories" },
    { label: "Budget Owner", value: "Sultan Alsaif" },
    { label: "Buyer Responsible", value: "Ahmed Al-Faisal" },
    { label: "Head of Department", value: "Hamza Alnemer" },
    { label: "Award Justification", value: "-" },
    { label: "Buyer participants", value: "-" },
  ],
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In turpis massa, vulputate id risus nec, auctor lobortis magna. Lorem ipsum dolor sit amet, consectetur adipiscing elit. In turpis massa, vulputate id risus nec, auctor lobortis magna. Lorem ipsum dolor sit amet, consectetur adipiscing elit. In turpis massa, vulputate id risus nec, auctor lobortis magna.",
  attachments: [
    { name: "Attachment 01", size: "146.5 Kb", type: "pdf" },
    { name: "Attachment 01", size: "146.5 Kb", type: "pdf" },
    { name: "Attachment 01", size: "146.5 Kb", type: "image" },
    { name: "Attachment 01", size: "146.5 Kb", type: "image" },
  ],
  items: [
    {
      no: "10",
      shortText: "Sample text here",
      qty: "10",
      uom: "AU",
      price: "100,000.00",
      plant: "SIRC Corporate Office",
      pr: "1000001145",
      prItem: "10"
    }
  ],
  serviceItems: [
    {
      no: "10",
      sNo: "1",
      shortText: "Sample text here",
      totalPrice: "100,000.00",
      uom: "AU",
      unitPrice: "50,000.00",
      netPrice: "100,000.00"
    }
  ],
  accountItems: [
    {
      no: "10",
      sNo: "1",
      glAccount: "805015 Consultancy Fees",
      costCenter: "10600000 - Technical Support",
      fundCenter: "106,0000.00"
    }
  ]
};

export const purchaseRequestDetails = {
  header: {
    type: "Purchase Request",
    title: "PO for Maintenance Tools Approval #4500001001",
    createdOn: "Oct 17 2023, 4:35 PM",
    status: "Ready",
    priority: "Critical",
    statusColor: "bg-purple-600"
  },
  approvers: [
    {
      role: "Procurement Director",
      name: "Mejdal Alqahtani",
      status: "In Approval",
      statusType: "warning"
    },
    {
      role: "EVP-Shared Services",
      name: "Abdulrahman AlObayed",
      status: "Approved",
      statusType: "success"
    },
    {
      role: "Approver Level",
      name: "Approver Name",
      status: "Reject",
      statusType: "danger",
      hasComment: true
    }
  ],
  fields: null,
  description: null,
  attachments: null,
  items: [
    {
      no: "10",
      shortText: "Sample text here",
      qty: "10",
      uom: "AU",
      price: "100,000.00",
      plant: "SIRC Corporate Office",
      pr: "1000001143",
      prItem: "10"
    }
  ],
  serviceItems: [
    {
      no: "10",
      sNo: "1",
      shortText: "Sample text here",
      totalPrice: "100,000.00",
      uom: "AU",
      unitPrice: "50,000.00",
      netPrice: "100,000.00"
    }
  ],
  accountItems: [
    {
      no: "10",
      sNo: "1",
      glAccount: "805015 Consultancy Fees",
      costCenter: "10600000 - Technical Support",
      fundCenter: "106,0000.00"
    }
  ]
};

export const leaveRequestDetails = {
  header: {
    type: "Leave Request",
    title: "Time Off Requests for Manar Alruku",
    createdOn: "Oct 17 2023, 4:35 PM"
  },
  approvers: [
    {
      role: "Manager 03",
      name: "Ibrahim",
      status: "Approved",
      statusType: "success"
    },
    {
      role: "Manager 02",
      name: "Yousuf",
      status: "In Approval",
      statusType: "warning"
    },
    {
      role: "Manager 01",
      name: "Faisal",
      status: "Reject",
      statusType: "danger",
      hasComment: true
    }
  ],
  fields: [
    { label: "Period", value: "10.30.2023 - 11.05.2023" },
    { label: "Time Type", value: "KaarTech Annual Type" },
    { label: "Initiated By", value: "Manar Alruku\non Oct 17 2023" }
  ],
  description: null,
  attachments: [
    { name: "Document 01", size: "146.5 Kb", type: "pdf" },
    { name: "Document 02", size: "146.5 Kb", type: "pdf" }
  ],
  items: null,
  serviceItems: null,
  accountItems: null
};
