"use client"

import { useState } from "react"
import {
  Menu,
  Bell,
  Search,
  LogOut,
  MessageSquare,
  X,
  TrendingUp,
  Users,
  BookOpen,
  BarChart3,
  ChevronRight,
  Send,
  LayoutDashboard,
  Calendar,
  ClipboardList,
  LineChart,
  Settings,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

// ... existing mock data ...
const mockMetrics = [
  {
    label: "Total Students",
    value: "1,234",
    trend: "+12%",
    icon: Users,
    color: "from-blue-600 to-blue-400",
    bgColor: "bg-blue-50/10",
  },
  {
    label: "Attendance Rate",
    value: "94.2%",
    trend: "+2.1%",
    icon: TrendingUp,
    color: "from-emerald-600 to-emerald-400",
    bgColor: "bg-emerald-50/10",
  },
  {
    label: "Assignments",
    value: "45",
    trend: "+8",
    icon: BookOpen,
    color: "from-purple-600 to-purple-400",
    bgColor: "bg-purple-50/10",
  },
  {
    label: "Performance Avg",
    value: "8.7/10",
    trend: "+0.3",
    icon: BarChart3,
    color: "from-orange-600 to-orange-400",
    bgColor: "bg-orange-50/10",
  },
]

const mockActivity = [
  {
    id: 1,
    type: "student",
    message: "New student enrolled: John Smith",
    time: "2 hours ago",
    icon: "👤",
    status: "success",
  },
  {
    id: 2,
    type: "assignment",
    message: "Assignment submitted: Math 101 Project",
    time: "4 hours ago",
    icon: "📝",
    status: "info",
  },
  {
    id: 3,
    type: "alert",
    message: "Low attendance warning: Class 3B",
    time: "1 day ago",
    icon: "⚠️",
    status: "warning",
  },
  {
    id: 4,
    type: "achievement",
    message: "Student achievement: Emma scored 100%",
    time: "2 days ago",
    icon: "⭐",
    status: "success",
  },
  {
    id: 5,
    type: "assignment",
    message: "Physics lab report due tomorrow",
    time: "3 days ago",
    icon: "📋",
    status: "info",
  },
  {
    id: 6,
    type: "student",
    message: "Parent meeting scheduled",
    time: "4 days ago",
    icon: "📅",
    status: "info",
  },
]

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/" },
  { name: "Students", icon: Users, href: "/students" },
  { name: "Attendance", icon: Calendar, href: "/attendance" },
  { name: "Assignments", icon: ClipboardList, href: "/assignments" },
  { name: "Analytics", icon: LineChart, href: "/analytics" },
  { name: "Settings", icon: Settings, href: "/settings" },
]

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [chatOpen, setChatOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI Assistant. How can I help you manage your school today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [loadedActivities, setLoadedActivities] = useState(4)
  const [currentPage, setCurrentPage] = useState("dashboard")

  const isCurrentPage = (href) => {
    if (href === "/") return currentPage === "dashboard"
    return currentPage === href.slice(1)
  }

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const userMsg = {
      id: messages.length + 1,
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMsg])
    setInputValue("")

    setTimeout(() => {
      const botMsg = {
        id: messages.length + 2,
        text: "I've processed your request. Would you like more information about student performance or attendance?",
        sender: "bot",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botMsg])
    }, 800)
  }

  const loadMoreActivities = () => {
    setLoadedActivities((prev) => Math.min(prev + 2, mockActivity.length))
  }

  return (
    <div className="flex h-screen bg-slate-950">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-0"
        } transition-all duration-300 bg-gradient-to-b from-slate-900 to-slate-950 border-r border-slate-700/50 overflow-hidden flex flex-col shadow-xl`}
      >
        {/* Logo Section */}
        <div className="p-6 border-b border-slate-700/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">📚</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">AI School</h1>
              <p className="text-xs text-slate-400">ERP System</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.name}
                onClick={() => setCurrentPage(item.href === "/" ? "dashboard" : item.href.slice(1))}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center gap-3 group font-medium text-sm ${
                  isCurrentPage(item.href)
                    ? "bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-white border-l-2 border-blue-500"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.name}</span>
                <ChevronRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            )
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-slate-700/50">
          <Button className="w-full justify-start gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/50">
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="bg-slate-900 border-b border-slate-700/50 px-6 py-4 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-4 flex-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-slate-300 hover:text-white hover:bg-slate-800"
            >
              <Menu className="w-5 h-5" />
            </Button>
            <div className="hidden md:flex flex-1 max-w-md">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search students, classes..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-slate-800 text-white text-sm placeholder:text-slate-500 border border-slate-700 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
                />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative text-slate-300 hover:text-white hover:bg-slate-800">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse" />
            </Button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg cursor-pointer hover:shadow-xl transition-shadow">
              AD
            </div>
          </div>
        </header>

        {/* Dashboard Grid */}
        <main className="flex-1 overflow-auto p-6 space-y-6">
          {currentPage === "dashboard" && (
            <>
              {/* Metrics Grid */}
              <div>
                <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Key Metrics</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                  {mockMetrics.map((metric, idx) => {
                    const Icon = metric.icon
                    return (
                      <Card
                        key={idx}
                        className="p-6 bg-slate-900 border border-slate-700/50 hover:border-slate-600 hover:shadow-lg transition-all duration-300 group cursor-pointer"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className={`p-3 rounded-lg ${metric.bgColor} border border-slate-700/50`}>
                            <Icon className="w-6 h-6 text-blue-400" />
                          </div>
                          <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/30 px-2.5 py-1 rounded-full border border-emerald-900/50">
                            {metric.trend}
                          </span>
                        </div>
                        <p className="text-sm text-slate-400 font-medium mb-2">{metric.label}</p>
                        <p className="text-3xl font-bold text-white">{metric.value}</p>
                      </Card>
                    )
                  })}
                </div>
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6 bg-slate-900 border border-slate-700/50">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-400" />
                    Weekly Attendance Trend
                  </h3>
                  <div className="space-y-4">
                    {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((day, i) => {
                      const height = [85, 92, 88, 95, 91][i]
                      return (
                        <div key={day} className="flex items-center gap-3">
                          <span className="text-sm text-slate-400 w-20 font-medium">{day}</span>
                          <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                            <div
                              className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-500"
                              style={{ width: `${height}%` }}
                            />
                          </div>
                          <span className="text-sm font-semibold text-white w-12 text-right">{height}%</span>
                        </div>
                      )
                    })}
                  </div>
                </Card>

                <Card className="p-6 bg-slate-900 border border-slate-700/50">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-purple-400" />
                    Class Performance Distribution
                  </h3>
                  <div className="space-y-4">
                    {[
                      { class: "Class 10A", grade: "A", percentage: 92 },
                      { class: "Class 10B", grade: "A-", percentage: 88 },
                      { class: "Class 9A", grade: "B+", percentage: 82 },
                      { class: "Class 9B", grade: "B", percentage: 78 },
                    ].map((item) => (
                      <div key={item.class} className="flex items-center gap-3">
                        <span className="text-sm text-slate-400 w-20 font-medium">{item.class}</span>
                        <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                          <div
                            className="h-full bg-gradient-to-r from-purple-500 to-purple-400 rounded-full transition-all duration-500"
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                        <span className="text-sm font-semibold text-purple-400 w-12 text-right">{item.grade}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Activity Feed */}
              <Card className="p-6 bg-slate-900 border border-slate-700/50">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Bell className="w-5 h-5 text-blue-400" />
                  Recent Activity
                </h3>
                <div className="space-y-3">
                  {mockActivity.slice(0, loadedActivities).map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-start gap-4 pb-4 border-b border-slate-700/50 last:border-0 hover:bg-slate-800/30 p-3 rounded-lg transition-colors"
                    >
                      <div className="text-2xl flex-shrink-0">{activity.icon}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-200 font-medium">{activity.message}</p>
                        <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
                      </div>
                      <div
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                          activity.status === "success"
                            ? "bg-emerald-950/30 text-emerald-400 border border-emerald-900/50"
                            : activity.status === "warning"
                              ? "bg-yellow-950/30 text-yellow-400 border border-yellow-900/50"
                              : "bg-blue-950/30 text-blue-400 border border-blue-900/50"
                        }`}
                      >
                        {activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
                      </div>
                    </div>
                  ))}
                </div>
                {loadedActivities < mockActivity.length && (
                  <button
                    onClick={loadMoreActivities}
                    className="w-full mt-4 px-4 py-2.5 text-sm font-medium text-blue-400 hover:text-blue-300 rounded-lg border border-blue-900/50 hover:bg-blue-950/20 transition-all duration-200"
                  >
                    Load More Activities
                  </button>
                )}
              </Card>
            </>
          )}

          {currentPage === "students" && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Students Management</h2>
              <Card className="p-8 bg-slate-900 border border-slate-700/50">
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <input
                      type="text"
                      placeholder="Search students..."
                      className="flex-1 px-4 py-2.5 rounded-lg bg-slate-800 text-white text-sm placeholder:text-slate-500 border border-slate-700 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
                    />
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">Add Student</Button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="border-b border-slate-700">
                        <tr>
                          <th className="text-left py-3 px-4 text-slate-400 font-semibold">Name</th>
                          <th className="text-left py-3 px-4 text-slate-400 font-semibold">Roll No</th>
                          <th className="text-left py-3 px-4 text-slate-400 font-semibold">Class</th>
                          <th className="text-left py-3 px-4 text-slate-400 font-semibold">Email</th>
                          <th className="text-left py-3 px-4 text-slate-400 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { name: "John Smith", roll: "001", class: "10A", email: "john@school.com", status: "Active" },
                          {
                            name: "Emma Johnson",
                            roll: "002",
                            class: "10A",
                            email: "emma@school.com",
                            status: "Active",
                          },
                          {
                            name: "Alex Kumar",
                            roll: "003",
                            class: "10B",
                            email: "alex@school.com",
                            status: "Active",
                          },
                          {
                            name: "Sarah Williams",
                            roll: "004",
                            class: "10B",
                            email: "sarah@school.com",
                            status: "Inactive",
                          },
                          {
                            name: "Mike Brown",
                            roll: "005",
                            class: "9A",
                            email: "mike@school.com",
                            status: "Active",
                          },
                        ].map((student, idx) => (
                          <tr
                            key={idx}
                            className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors"
                          >
                            <td className="py-3 px-4 text-slate-200 font-medium">{student.name}</td>
                            <td className="py-3 px-4 text-slate-400">{student.roll}</td>
                            <td className="py-3 px-4 text-slate-400">{student.class}</td>
                            <td className="py-3 px-4 text-slate-400">{student.email}</td>
                            <td className="py-3 px-4">
                              <span
                                className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                                  student.status === "Active"
                                    ? "bg-emerald-950/30 text-emerald-400 border border-emerald-900/50"
                                    : "bg-slate-800 text-slate-400 border border-slate-700"
                                }`}
                              >
                                {student.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {currentPage === "attendance" && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Attendance Management</h2>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="p-6 bg-slate-900 border border-slate-700/50">
                  <p className="text-slate-400 text-sm font-medium mb-2">Overall Attendance</p>
                  <p className="text-3xl font-bold text-white">94.2%</p>
                  <p className="text-xs text-emerald-400 mt-2">+2.1% from last week</p>
                </Card>
                <Card className="p-6 bg-slate-900 border border-slate-700/50">
                  <p className="text-slate-400 text-sm font-medium mb-2">Present Today</p>
                  <p className="text-3xl font-bold text-white">1,156</p>
                  <p className="text-xs text-slate-500 mt-2">out of 1,234 students</p>
                </Card>
                <Card className="p-6 bg-slate-900 border border-slate-700/50">
                  <p className="text-slate-400 text-sm font-medium mb-2">Absent Today</p>
                  <p className="text-3xl font-bold text-white">78</p>
                  <p className="text-xs text-yellow-400 mt-2">6.3% absence rate</p>
                </Card>
              </div>
              <Card className="mt-6 p-6 bg-slate-900 border border-slate-700/50">
                <h3 className="text-lg font-semibold text-white mb-4">Class-wise Attendance</h3>
                <div className="space-y-4">
                  {[
                    { class: "Class 10A", present: 42, absent: 2, percentage: 95 },
                    { class: "Class 10B", present: 40, absent: 3, percentage: 93 },
                    { class: "Class 9A", present: 38, absent: 4, percentage: 90 },
                    { class: "Class 9B", present: 36, absent: 5, percentage: 88 },
                  ].map((item) => (
                    <div
                      key={item.class}
                      className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg border border-slate-700/50"
                    >
                      <div>
                        <p className="font-medium text-white">{item.class}</p>
                        <p className="text-xs text-slate-400">
                          {item.present} present, {item.absent} absent
                        </p>
                      </div>
                      <span className="text-lg font-bold text-emerald-400">{item.percentage}%</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {currentPage === "assignments" && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Assignments Management</h2>
              <Card className="p-6 bg-slate-900 border border-slate-700/50">
                <div className="flex gap-4 mb-6">
                  <input
                    type="text"
                    placeholder="Search assignments..."
                    className="flex-1 px-4 py-2.5 rounded-lg bg-slate-800 text-white text-sm placeholder:text-slate-500 border border-slate-700 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
                  />
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">Create Assignment</Button>
                </div>
                <div className="space-y-4">
                  {[
                    {
                      title: "Math Project - Chapter 5",
                      class: "Class 10A",
                      dueDate: "Dec 15, 2024",
                      submitted: 38,
                      total: 44,
                      status: "In Progress",
                    },
                    {
                      title: "Science Experiment Report",
                      class: "Class 10B",
                      dueDate: "Dec 18, 2024",
                      submitted: 35,
                      total: 43,
                      status: "Pending",
                    },
                    {
                      title: "English Essay Assignment",
                      class: "Class 9A",
                      dueDate: "Dec 10, 2024",
                      submitted: 40,
                      total: 42,
                      status: "Submitted",
                    },
                    {
                      title: "History Project",
                      class: "Class 9B",
                      dueDate: "Dec 20, 2024",
                      submitted: 28,
                      total: 41,
                      status: "In Progress",
                    },
                  ].map((assignment, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-slate-800/30 rounded-lg border border-slate-700/50 hover:border-slate-600 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-white">{assignment.title}</h4>
                          <p className="text-xs text-slate-400 mt-1">
                            {assignment.class} • Due: {assignment.dueDate}
                          </p>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                            assignment.status === "Submitted"
                              ? "bg-emerald-950/30 text-emerald-400"
                              : assignment.status === "In Progress"
                                ? "bg-blue-950/30 text-blue-400"
                                : "bg-yellow-950/30 text-yellow-400"
                          }`}
                        >
                          {assignment.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                            style={{ width: `${(assignment.submitted / assignment.total) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm text-slate-400 ml-4">
                          {assignment.submitted}/{assignment.total}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {currentPage === "analytics" && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Analytics & Reports</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6 bg-slate-900 border border-slate-700/50">
                  <h3 className="text-lg font-semibold text-white mb-4">Student Performance Distribution</h3>
                  <div className="space-y-4">
                    {[
                      { grade: "A+ (90-100)", students: 156, percentage: 65 },
                      { grade: "A (80-89)", students: 89, percentage: 45 },
                      { grade: "B+ (70-79)", students: 45, percentage: 35 },
                      { grade: "B (60-69)", students: 28, percentage: 25 },
                      { grade: "Below 60", students: 12, percentage: 10 },
                    ].map((item) => (
                      <div key={item.grade} className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="text-sm text-slate-300 font-medium">{item.grade}</p>
                          <div className="mt-2 h-2 bg-slate-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                              style={{ width: `${item.percentage}%` }}
                            />
                          </div>
                        </div>
                        <span className="text-sm text-slate-400 ml-4">{item.students}</span>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-6 bg-slate-900 border border-slate-700/50">
                  <h3 className="text-lg font-semibold text-white mb-4">Attendance by Month</h3>
                  <div className="space-y-4">
                    {[
                      { month: "September", attendance: 92 },
                      { month: "October", attendance: 93 },
                      { month: "November", attendance: 94 },
                      { month: "December", attendance: 94.2 },
                    ].map((item) => (
                      <div key={item.month} className="flex items-center gap-3">
                        <span className="text-sm text-slate-400 w-24 font-medium">{item.month}</span>
                        <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-500 to-teal-500"
                            style={{ width: `${item.attendance}%` }}
                          />
                        </div>
                        <span className="text-sm font-semibold text-emerald-400 w-12 text-right">
                          {item.attendance}%
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {currentPage === "settings" && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Settings</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6 bg-slate-900 border border-slate-700/50">
                  <h3 className="text-lg font-semibold text-white mb-4">School Information</h3>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm text-slate-400 font-medium mb-2">School Name</label>
                      <input
                        type="text"
                        defaultValue="AI School"
                        className="w-full px-4 py-2.5 rounded-lg bg-slate-800 text-white text-sm border border-slate-700 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-slate-400 font-medium mb-2">Email</label>
                      <input
                        type="email"
                        defaultValue="admin@aischool.com"
                        className="w-full px-4 py-2.5 rounded-lg bg-slate-800 text-white text-sm border border-slate-700 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-slate-400 font-medium mb-2">Phone</label>
                      <input
                        type="tel"
                        defaultValue="+1 (555) 123-4567"
                        className="w-full px-4 py-2.5 rounded-lg bg-slate-800 text-white text-sm border border-slate-700 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
                      />
                    </div>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-6">Save Changes</Button>
                  </form>
                </Card>

                <Card className="p-6 bg-slate-900 border border-slate-700/50">
                  <h3 className="text-lg font-semibold text-white mb-4">Preferences</h3>
                  <div className="space-y-4">
                    {[
                      { label: "Email Notifications", enabled: true },
                      { label: "Dark Mode", enabled: true },
                      { label: "Two-Factor Authentication", enabled: false },
                      { label: "Monthly Reports", enabled: true },
                    ].map((pref) => (
                      <div
                        key={pref.label}
                        className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg border border-slate-700/50"
                      >
                        <span className="text-sm text-slate-300 font-medium">{pref.label}</span>
                        <button
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            pref.enabled ? "bg-blue-600" : "bg-slate-700"
                          }`}
                        >
                          <span
                            className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                              pref.enabled ? "translate-x-5" : "translate-x-1"
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Floating Chatbot */}
      <div className="fixed bottom-6 right-6 z-50">
        {chatOpen && (
          <Card className="w-96 max-h-96 flex flex-col shadow-2xl mb-4 animate-in fade-in slide-in-from-bottom-4 duration-300 bg-slate-900 border border-slate-700/50">
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-lg flex items-center justify-between border-b border-slate-800">
              <h3 className="font-semibold flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                AI Assistant
              </h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setChatOpen(false)}
                className="text-white hover:bg-white/20 h-8 w-8"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-xs px-4 py-2.5 rounded-lg text-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-blue-600 text-white rounded-br-none"
                        : "bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-none"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-slate-700/50 flex gap-2">
              <input
                type="text"
                placeholder="Ask something..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                className="flex-1 px-3 py-2.5 rounded-lg bg-slate-800 text-white text-sm placeholder:text-slate-500 border border-slate-700 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
              />
              <Button
                size="icon"
                onClick={handleSendMessage}
                className="bg-blue-600 hover:bg-blue-700 text-white h-10 w-10"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        )}

        {/* Floating Button */}
        <Button
          size="icon"
          onClick={() => setChatOpen(!chatOpen)}
          className="w-14 h-14 rounded-full shadow-lg bg-gradient-to-br from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border border-blue-500/30"
        >
          <MessageSquare className="w-6 h-6" />
        </Button>
      </div>
    </div>
  )
}
