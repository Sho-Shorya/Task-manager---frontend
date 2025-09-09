
const employees = [
  {
    "id": 1,
    "firstName": "Aarav",
    "email": "employee1@e.com",
    "password": "123",
    "taskNumbers": {
      "active": 2,
      "newtask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "title": "Prepare monthly report",
        "description": "Compile sales and revenue data for August",
        "date": "2025-09-10",
        "category": "Reporting",
        "active": true,
        "newtask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Fix login bug",
        "description": "Resolve issue with login session timeout",
        "date": "2025-09-12",
        "category": "Development",
        "active": true,
        "newtask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Team meeting",
        "description": "Weekly sync with project team",
        "date": "2025-09-15",
        "category": "Meeting",
        "active": false,
        "newtask": false,
        "completed": true,
        "failed": false
      }
    ]
  },
  {
    "id": 2,
    "firstName": "Priya",
    "email": "employee2@e.com",
    "password": "123",
    "taskNumbers": {
      "active": 2,
      "newtask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "title": "Client follow-up",
        "description": "Send proposal draft to client ABC",
        "date": "2025-09-09",
        "category": "Communication",
        "active": false,
        "newtask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Database backup",
        "description": "Perform scheduled backup of production DB",
        "date": "2025-09-10",
        "category": "Database",
        "active": false,
        "newtask": false,
        "completed": false,
        "failed": true
      },
      {
        "title": "Update documentation",
        "description": "Add new API endpoints to technical docs",
        "date": "2025-09-14",
        "category": "Documentation",
        "active": true,
        "newtask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Code review",
        "description": "Review pull requests from frontend team",
        "date": "2025-09-16",
        "category": "Development",
        "active": true,
        "newtask": false,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 3,
    "firstName": "Rohan",
    "email": "employee3@e.com",
    "password": "123",
    "taskNumbers": {
      "active": 2,
      "newtask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "title": "Prepare training slides",
        "description": "Create material for SQL workshop",
        "date": "2025-09-11",
        "category": "Training",
        "active": true,
        "newtask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Bug triage",
        "description": "Check JIRA tickets and assign priorities",
        "date": "2025-09-13",
        "category": "Management",
        "active": false,
        "newtask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Deploy new version",
        "description": "Deploy v2.3 of the internal dashboard",
        "date": "2025-09-15",
        "category": "DevOps",
        "active": true,
        "newtask": false,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 4,
    "firstName": "Neha",
    "email": "employee4@e.com",
    "password": "123",
    "taskNumbers": {
      "active": 2,
      "newtask": 1,
      "completed": 2,
      "failed": 0
    },
    "tasks": [
      {
        "title": "Prepare invoice",
        "description": "Generate invoice for Project X",
        "date": "2025-09-09",
        "category": "Finance",
        "active": false,
        "newtask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Fix CSS issues",
        "description": "Resolve layout bugs in dashboard UI",
        "date": "2025-09-12",
        "category": "Frontend",
        "active": true,
        "newtask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Team lunch",
        "description": "Organize Friday team lunch",
        "date": "2025-09-13",
        "category": "Event",
        "active": false,
        "newtask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Audit logs",
        "description": "Check error logs for unusual activity",
        "date": "2025-09-14",
        "category": "Security",
        "active": true,
        "newtask": false,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 5,
    "firstName": "Kabir",
    "email": "employee5@e.com",
    "password": "123",
    "taskNumbers": {
      "active": 3,
      "newtask": 2,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "title": "Market research",
        "description": "Collect data on competitor features",
        "date": "2025-09-08",
        "category": "Research",
        "active": false,
        "newtask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Onboard new intern",
        "description": "Provide system access and orientation",
        "date": "2025-09-10",
        "category": "HR",
        "active": true,
        "newtask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Server monitoring",
        "description": "Check CPU and memory usage daily",
        "date": "2025-09-12",
        "category": "DevOps",
        "active": true,
        "newtask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Write blog post",
        "description": "Draft blog post on new product launch",
        "date": "2025-09-15",
        "category": "Marketing",
        "active": false,
        "newtask": false,
        "completed": false,
        "failed": true
      },
      {
        "title": "Testing automation",
        "description": "Add unit tests for user module",
        "date": "2025-09-17",
        "category": "QA",
        "active": true,
        "newtask": true,
        "completed": false,
        "failed": false
      }
    ]
  }
];


const admin = [
  {
    "id": 1,
    "email": "admin1@a.com",
    "password": "123"
  },
  {
    "id": 2,
    "email": "admin2@a.com",
    "password": "123"
  }
]

export const setLocalStorage = () => {
  if (!localStorage.getItem("employees")) {
    localStorage.setItem("employees", JSON.stringify(employees));
  }
  if (!localStorage.getItem("admin")) {
    localStorage.setItem("admin", JSON.stringify(admin));
  }
};

export const getLocalStorage = () => {
  try {
    const employees = JSON.parse(localStorage.getItem("employees") || "[]");
    const admin = JSON.parse(localStorage.getItem("admin") || "[]");
    return { employees, admin };
  } catch {
    return { employees: [], admin: [] };
  }
};