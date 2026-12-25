
import React, { useEffect, useState } from "react";
import {
  LayoutDashboard, BedDouble, CalendarDays, Users,
  CreditCard, ClipboardList, UserRound, Search,
  Bell, Plus, Menu, X, Edit, Trash2, Eye,
  CheckCircle, Clock, LogIn, LogOut, DollarSign,
  TrendingUp, TrendingDown, Building2, CalendarCheck,
  Sparkles, ChevronDown, Filter, Download, Phone,
  Mail, MapPin, Check, AlertCircle, Wallet,
  MoreHorizontal, Brush, KeyRound
} from "lucide-react";
import "./App.css";

const initialRooms = [
  { id: 101, number: "101", type: "Standard", floor: 1, price: 85, capacity: 2, status: "Available" },
  { id: 102, number: "102", type: "Deluxe", floor: 1, price: 125, capacity: 2, status: "Occupied" },
  { id: 103, number: "103", type: "Suite", floor: 1, price: 220, capacity: 4, status: "Cleaning" },
  { id: 201, number: "201", type: "Standard", floor: 2, price: 85, capacity: 2, status: "Available" },
  { id: 202, number: "202", type: "Deluxe", floor: 2, price: 125, capacity: 3, status: "Occupied" },
  { id: 203, number: "203", type: "Suite", floor: 2, price: 220, capacity: 4, status: "Available" },
  { id: 301, number: "301", type: "Executive", floor: 3, price: 180, capacity: 2, status: "Maintenance" },
  { id: 302, number: "302", type: "Deluxe", floor: 3, price: 125, capacity: 3, status: "Available" },
  { id: 303, number: "303", type: "Suite", floor: 3, price: 220, capacity: 4, status: "Occupied" },
  { id: 401, number: "401", type: "Presidential", floor: 4, price: 450, capacity: 5, status: "Available" }
];

const initialReservations = [
  { id: 1, guest: "James Anderson", email: "james@email.com", phone: "+1 555 0101", room: "102", type: "Deluxe", checkIn: "2026-12-12", checkOut: "2026-12-16", guests: 2, total: 500, payment: "Paid", status: "Checked In" },
  { id: 2, guest: "Sophia Williams", email: "sophia@email.com", phone: "+1 555 0102", room: "202", type: "Deluxe", checkIn: "2026-12-13", checkOut: "2026-12-17", guests: 2, total: 500, payment: "Paid", status: "Checked In" },
  { id: 3, guest: "Robert Miller", email: "robert@email.com", phone: "+1 555 0103", room: "203", type: "Suite", checkIn: "2026-12-14", checkOut: "2026-12-18", guests: 3, total: 880, payment: "Pending", status: "Confirmed" },
  { id: 4, guest: "Emma Thompson", email: "emma@email.com", phone: "+1 555 0104", room: "101", type: "Standard", checkIn: "2026-12-15", checkOut: "2026-12-18", guests: 2, total: 255, payment: "Pending", status: "Confirmed" },
  { id: 5, guest: "William Davis", email: "william@email.com", phone: "+1 555 0105", room: "303", type: "Suite", checkIn: "2026-12-10", checkOut: "2026-12-13", guests: 2, total: 660, payment: "Paid", status: "Checked In" },
  { id: 6, guest: "Olivia Martin", email: "olivia@email.com", phone: "+1 555 0106", room: "401", type: "Presidential", checkIn: "2026-12-18", checkOut: "2026-12-22", guests: 4, total: 1800, payment: "Pending", status: "Confirmed" }
];

const initialStaff = [
  { id: 1, name: "Sarah Johnson", role: "Hotel Manager", department: "Management", phone: "+1 555 1001", status: "Active" },
  { id: 2, name: "Michael Brown", role: "Receptionist", department: "Front Desk", phone: "+1 555 1002", status: "Active" },
  { id: 3, name: "Emily Davis", role: "Housekeeper", department: "Housekeeping", phone: "+1 555 1003", status: "Active" },
  { id: 4, name: "Daniel Wilson", role: "Chef", department: "Restaurant", phone: "+1 555 1004", status: "Active" },
  { id: 5, name: "Sophia Taylor", role: "Accountant", department: "Finance", phone: "+1 555 1005", status: "On Leave" }
];

const initialTasks = [
  { id: 1, room: "103", task: "Room cleaning", assigned: "Emily Davis", priority: "High", status: "In Progress" },
  { id: 2, room: "201", task: "Room inspection", assigned: "Emily Davis", priority: "Medium", status: "Pending" },
  { id: 3, room: "301", task: "Maintenance check", assigned: "Michael Brown", priority: "High", status: "Pending" },
  { id: 4, room: "102", task: "Restock amenities", assigned: "Emily Davis", priority: "Low", status: "Completed" }
];

function load(key, fallback) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

const money = value => "$" + Number(value || 0).toLocaleString();

function App() {
  const [page, setPage] = useState("Dashboard");
  const [rooms, setRooms] = useState(() => load("stay_rooms", initialRooms));
  const [reservations, setReservations] = useState(() => load("stay_reservations", initialReservations));
  const [staff, setStaff] = useState(() => load("stay_staff", initialStaff));
  const [tasks, setTasks] = useState(() => load("stay_tasks", initialTasks));

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [modal, setModal] = useState("");
  const [selected, setSelected] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => localStorage.setItem("stay_rooms", JSON.stringify(rooms)), [rooms]);
  useEffect(() => localStorage.setItem("stay_reservations", JSON.stringify(reservations)), [reservations]);
  useEffect(() => localStorage.setItem("stay_staff", JSON.stringify(staff)), [staff]);
  useEffect(() => localStorage.setItem("stay_tasks", JSON.stringify(tasks)), [tasks]);

  const notify = message => {
    setToast(message);
    setTimeout(() => setToast(""), 2500);
  };

  const menu = [
    { section: "OVERVIEW", items: [
      ["Dashboard", LayoutDashboard],
      ["Rooms", BedDouble],
      ["Reservations", CalendarDays],
      ["Guests", Users]
    ]},
    { section: "OPERATIONS", items: [
      ["Check-in / Check-out", KeyRound],
      ["Housekeeping", Brush],
      ["Payments", CreditCard],
      ["Staff", UserRound]
    ]}
  ];

  const available = rooms.filter(r => r.status === "Available").length;
  const occupied = rooms.filter(r => r.status === "Occupied").length;
  const occupancy = rooms.length ? Math.round(occupied / rooms.length * 100) : 0;
  const confirmed = reservations.filter(r => r.status !== "Cancelled").length;
  const revenue = reservations
    .filter(r => r.payment === "Paid" && r.status !== "Cancelled")
    .reduce((sum, r) => sum + Number(r.total), 0);

  const openModal = (type, item = null) => {
    setSelected(item);
    setModal(type);
  };

  const closeModal = () => {
    setModal("");
    setSelected(null);
  };

  const updateRoom = (id, status) => {
    setRooms(old => old.map(r => r.id === id ? { ...r, status } : r));
  };

  const saveRoom = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const room = {
      id: selected?.id || Date.now(),
      number: f.get("number"),
      type: f.get("type"),
      floor: Number(f.get("floor")),
      price: Number(f.get("price")),
      capacity: Number(f.get("capacity")),
      status: f.get("status")
    };

    setRooms(old => selected
      ? old.map(r => r.id === selected.id ? room : r)
      : [room, ...old]
    );
    notify(selected ? "Room updated" : "Room added successfully");
    closeModal();
  };

  const saveReservation = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const room = rooms.find(r => r.number === f.get("room"));
    if (!room) return notify("Please select a valid room");

    if (room.status === "Occupied" && !selected) {
      return notify("This room is currently occupied");
    }

    const checkIn = f.get("checkIn");
    const checkOut = f.get("checkOut");
    const nights = Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000);

    if (!Number.isFinite(nights) || nights <= 0) {
      return notify("Check-out must be after check-in");
    }

    const reservation = {
      id: selected?.id || Date.now(),
      guest: f.get("guest"),
      email: f.get("email"),
      phone: f.get("phone"),
      room: room.number,
      type: room.type,
      checkIn,
      checkOut,
      guests: Number(f.get("guests")),
      total: room.price * nights,
      payment: f.get("payment"),
      status: selected?.status || "Confirmed"
    };

    setReservations(old => selected
      ? old.map(r => r.id === selected.id ? reservation : r)
      : [reservation, ...old]
    );

    notify(selected ? "Reservation updated" : "Reservation created successfully");
    closeModal();
  };

  const checkIn = reservation => {
    setReservations(old => old.map(r =>
      r.id === reservation.id ? { ...r, status: "Checked In" } : r
    ));
    updateRoom(rooms.find(r => r.number === reservation.room)?.id, "Occupied");
    notify(`${reservation.guest} checked in`);
  };

  const checkOut = reservation => {
    setReservations(old => old.map(r =>
      r.id === reservation.id ? { ...r, status: "Checked Out" } : r
    ));
    updateRoom(rooms.find(r => r.number === reservation.room)?.id, "Cleaning");
    setTasks(old => [{
      id: Date.now(),
      room: reservation.room,
      task: "Post-checkout cleaning",
      assigned: "Unassigned",
      priority: "High",
      status: "Pending"
    }, ...old]);
    notify(`${reservation.guest} checked out. Room sent to housekeeping.`);
  };

  const cancelReservation = id => {
    if (!window.confirm("Cancel this reservation?")) return;
    const reservation = reservations.find(r => r.id === id);
    setReservations(old => old.map(r =>
      r.id === id ? { ...r, status: "Cancelled" } : r
    ));
    const room = rooms.find(r => r.number === reservation?.room);
    if (room && reservation?.status === "Confirmed") updateRoom(room.id, "Available");
    notify("Reservation cancelled");
  };

  const updatePayment = id => {
    setReservations(old => old.map(r =>
      r.id === id ? { ...r, payment: "Paid" } : r
    ));
    notify("Payment recorded successfully");
  };

  const saveStaff = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const person = {
      id: selected?.id || Date.now(),
      name: f.get("name"),
      role: f.get("role"),
      department: f.get("department"),
      phone: f.get("phone"),
      status: f.get("status")
    };
    setStaff(old => selected
      ? old.map(s => s.id === selected.id ? person : s)
      : [person, ...old]
    );
    notify("Staff record saved");
    closeModal();
  };

  const saveTask = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    setTasks(old => [{
      id: Date.now(),
      room: f.get("room"),
      task: f.get("task"),
      assigned: f.get("assigned"),
      priority: f.get("priority"),
      status: "Pending"
    }, ...old]);
    notify("Housekeeping task created");
    closeModal();
  };

  const filteredRooms = rooms.filter(r => {
    const matchesSearch = [r.number, r.type, r.status].join(" ").toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (filter === "All" || r.status === filter);
  });

  const filteredReservations = reservations.filter(r =>
    [r.guest, r.room, r.email, r.status].join(" ").toLowerCase().includes(search.toLowerCase())
  );

  const initials = name => name.split(" ").map(x => x[0]).slice(0, 2).join("").toUpperCase();

  const Avatar = ({ name }) => (
    <div className="avatar">{initials(name || "?")}</div>
  );

  const Status = ({ value }) => (
    <span className={"status " + value.toLowerCase().replaceAll(" ", "-")}>
      <i/> {value}
    </span>
  );

  const Heading = ({ title, subtitle, action }) => (
    <div className="page-heading">
      <div><h1>{title}</h1><p>{subtitle}</p></div>
      {action}
    </div>
  );

  const Stat = ({ title, value, icon: Icon, color, change }) => (
    <div className="stat-card">
      <div className="stat-top"><span>{title}</span><div className={"stat-icon " + color}><Icon size={20}/></div></div>
      <h2>{value}</h2>
      <div className="stat-foot"><TrendingUp size={14}/>{change}</div>
    </div>
  );

  const TableEmpty = ({ text }) => <div className="empty">{text}</div>;

  const Dashboard = () => (
    <>
      <Heading title="Dashboard" subtitle="Welcome back! Here's your hotel overview."
        action={<button className="primary-btn" onClick={() => openModal("reservation")}><Plus size={17}/> New Reservation</button>}
      />

      <div className="stats-grid">
        <Stat title="Total Rooms" value={rooms.length} icon={BedDouble} color="purple" change="Hotel inventory"/>
        <Stat title="Available Rooms" value={available} icon={CheckCircle} color="green" change="Ready for guests"/>
        <Stat title="Occupancy Rate" value={occupancy + "%"} icon={Building2} color="orange" change={occupied + " occupied rooms"}/>
        <Stat title="Paid Revenue" value={money(revenue)} icon={DollarSign} color="blue" change="Recorded payments"/>
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-heading"><div><h3>Room Overview</h3><p>Current room availability</p></div><button className="text-btn" onClick={() => setPage("Rooms")}>View rooms →</button></div>
          <div className="room-overview">
            {[
              ["Available", available, "green"],
              ["Occupied", occupied, "purple"],
              ["Cleaning", rooms.filter(r => r.status === "Cleaning").length, "orange"],
              ["Maintenance", rooms.filter(r => r.status === "Maintenance").length, "red"]
            ].map(([name, count, color]) => (
              <div className="room-stat" key={name}>
                <span className={"legend " + color}></span>
                <span>{name}</span><strong>{count}</strong>
              </div>
            ))}
          </div>
          <div className="occupancy-bar"><div style={{width: occupancy + "%"}}/></div>
          <div className="occupancy-label"><span>Room occupancy</span><strong>{occupancy}%</strong></div>
        </section>

        <section className="panel">
          <div className="panel-heading"><div><h3>Today's Summary</h3><p>Reservation activity</p></div><CalendarCheck size={19}/></div>
          <div className="summary-list">
            <div><span><LogIn/> Check-ins</span><strong>{reservations.filter(r => r.status === "Confirmed" && r.checkIn === new Date().toISOString().slice(0,10)).length}</strong></div>
            <div><span><LogOut/> Check-outs</span><strong>{reservations.filter(r => r.status === "Checked In" && r.checkOut === new Date().toISOString().slice(0,10)).length}</strong></div>
            <div><span><CalendarDays/> Total reservations</span><strong>{confirmed}</strong></div>
          </div>
        </section>
      </div>

      <section className="panel">
        <div className="panel-heading"><div><h3>Recent Reservations</h3><p>Latest guest bookings</p></div><button className="text-btn" onClick={() => setPage("Reservations")}>View all →</button></div>
        <ReservationTable data={reservations.slice(0, 5)}/>
      </section>

      <div className="dashboard-grid lower-grid">
        <section className="panel">
          <div className="panel-heading"><div><h3>Room Availability</h3><p>Room status by number</p></div></div>
          <div className="mini-rooms">
            {rooms.slice(0, 10).map(r => (
              <div key={r.id} className={"mini-room " + r.status.toLowerCase()} title={`Room ${r.number}: ${r.status}`}>{r.number}</div>
            ))}
          </div>
        </section>
        <section className="panel">
          <div className="panel-heading"><div><h3>Housekeeping Tasks</h3><p>Recent room operations</p></div><button className="text-btn" onClick={() => setPage("Housekeeping")}>View all →</button></div>
          {tasks.slice(0, 3).map(t => (
            <div className="task-mini" key={t.id}>
              <div><strong>Room {t.room}</strong><small>{t.task}</small></div>
              <Status value={t.status}/>
            </div>
          ))}
        </section>
      </div>
    </>
  );

  const ReservationTable = ({ data }) => (
    <div className="table-wrap"><table>
      <thead><tr><th>GUEST</th><th>ROOM</th><th>CHECK-IN</th><th>CHECK-OUT</th><th>AMOUNT</th><th>PAYMENT</th><th>STATUS</th></tr></thead>
      <tbody>{data.map(r => (
        <tr key={r.id}>
          <td><div className="person-cell"><Avatar name={r.guest}/><div><strong>{r.guest}</strong><small>{r.email}</small></div></div></td>
          <td>#{r.room}</td><td>{r.checkIn}</td><td>{r.checkOut}</td>
          <td className="money">{money(r.total)}</td><td><Status value={r.payment}/></td><td><Status value={r.status}/></td>
        </tr>
      ))}</tbody>
    </table>{data.length === 0 && <TableEmpty text="No reservations found."/>}</div>
  );

  const Rooms = () => (
    <>
      <Heading title="Room Management" subtitle="Manage room inventory, pricing and availability."
        action={<button className="primary-btn" onClick={() => openModal("room")}><Plus size={17}/> Add Room</button>}
      />
      <div className="stats-grid">
        <Stat title="Total Rooms" value={rooms.length} icon={BedDouble} color="purple" change="Room inventory"/>
        <Stat title="Available" value={available} icon={CheckCircle} color="green" change="Ready to book"/>
        <Stat title="Occupied" value={occupied} icon={Users} color="blue" change="Currently occupied"/>
        <Stat title="Maintenance" value={rooms.filter(r => r.status === "Maintenance").length} icon={AlertCircle} color="orange" change="Under maintenance"/>
      </div>
      <section className="panel">
        <div className="toolbar">
          <div className="search-box"><Search size={16}/><input placeholder="Search rooms..." value={search} onChange={e => setSearch(e.target.value)}/></div>
          <select value={filter} onChange={e => setFilter(e.target.value)} className="select-filter">
            {["All","Available","Occupied","Cleaning","Maintenance"].map(x => <option key={x}>{x}</option>)}
          </select>
        </div>
        <div className="room-grid">
          {filteredRooms.map(r => (
            <div className="room-card" key={r.id}>
              <div className="room-card-top"><div className="room-symbol"><BedDouble size={22}/></div><Status value={r.status}/></div>
              <div className="room-number">Room {r.number}</div>
              <p>{r.type} Room · Floor {r.floor}</p>
              <div className="room-details"><span><Users size={14}/> {r.capacity} Guests</span><strong>{money(r.price)} <small>/ night</small></strong></div>
              <div className="room-actions">
                <button onClick={() => openModal("room",r)}><Edit size={14}/> Edit</button>
                <select value={r.status} onChange={e => updateRoom(r.id,e.target.value)}>
                  {["Available","Occupied","Cleaning","Maintenance"].map(x => <option key={x}>{x}</option>)}
                </select>
                <button className="delete-btn" onClick={() => {
                  if (window.confirm("Delete this room?")) {
                    setRooms(old => old.filter(x => x.id !== r.id));
                    notify("Room deleted");
                  }
                }}><Trash2 size={14}/></button>
              </div>
            </div>
          ))}
        </div>
        {filteredRooms.length === 0 && <TableEmpty text="No rooms match your search."/>}
      </section>
    </>
  );

  const Reservations = () => (
    <>
      <Heading title="Reservations" subtitle="Manage guest bookings and room reservations."
        action={<button className="primary-btn" onClick={() => openModal("reservation")}><Plus size={17}/> New Reservation</button>}
      />
      <section className="panel">
        <div className="toolbar">
          <div className="search-box"><Search size={16}/><input placeholder="Search guests or rooms..." value={search} onChange={e => setSearch(e.target.value)}/></div>
          <button className="outline-btn" onClick={() => {
            const csv = ["Guest,Room,Check-in,Check-out,Total,Payment,Status",...reservations.map(r => [r.guest,r.room,r.checkIn,r.checkOut,r.total,r.payment,r.status].join(","))].join("\n");
            const a = document.createElement("a");
            a.href = URL.createObjectURL(new Blob([csv],{type:"text/csv"}));
            a.download = "reservations.csv";
            a.click();
            notify("Reservations exported");
          }}><Download size={15}/> Export</button>
        </div>
        <div className="table-wrap"><table>
          <thead><tr><th>GUEST</th><th>ROOM</th><th>CHECK-IN</th><th>CHECK-OUT</th><th>AMOUNT</th><th>PAYMENT</th><th>STATUS</th><th>ACTIONS</th></tr></thead>
          <tbody>{filteredReservations.map(r => (
            <tr key={r.id}>
              <td><div className="person-cell"><Avatar name={r.guest}/><div><strong>{r.guest}</strong><small>{r.email}</small></div></div></td>
              <td>#{r.room}</td><td>{r.checkIn}</td><td>{r.checkOut}</td><td className="money">{money(r.total)}</td>
              <td><Status value={r.payment}/></td><td><Status value={r.status}/></td>
              <td><div className="actions">
                <button title="Edit" onClick={() => openModal("reservation",r)}><Edit size={15}/></button>
                {r.status === "Confirmed" && <button title="Check in" className="approve" onClick={() => checkIn(r)}><LogIn size={15}/></button>}
                {r.status === "Checked In" && <button title="Check out" className="approve" onClick={() => checkOut(r)}><LogOut size={15}/></button>}
                {r.status !== "Cancelled" && r.status !== "Checked Out" && <button title="Cancel" className="reject" onClick={() => cancelReservation(r.id)}><X size={15}/></button>}
              </div></td>
            </tr>
          ))}</tbody>
        </table>{filteredReservations.length === 0 && <TableEmpty text="No reservations found."/>}</div>
      </section>
    </>
  );

  const Guests = () => {
    const unique = [...new Map(reservations.map(r => [r.email,r])).values()];
    const data = unique.filter(r => [r.guest,r.email,r.phone].join(" ").toLowerCase().includes(search.toLowerCase()));
    return <>
      <Heading title="Guests" subtitle="View guest profiles and reservation history."/>
      <div className="stats-grid">
        <Stat title="Total Guests" value={unique.length} icon={Users} color="purple" change="Unique guest records"/>
        <Stat title="Current Guests" value={reservations.filter(r => r.status === "Checked In").length} icon={Building2} color="green" change="Checked in"/>
        <Stat title="Upcoming Guests" value={reservations.filter(r => r.status === "Confirmed").length} icon={CalendarDays} color="blue" change="Confirmed bookings"/>
        <Stat title="Total Bookings" value={reservations.length} icon={CalendarCheck} color="orange" change="All records"/>
      </div>
      <section className="panel">
        <div className="toolbar"><div className="search-box"><Search size={16}/><input placeholder="Search guests..." value={search} onChange={e => setSearch(e.target.value)}/></div></div>
        <div className="table-wrap"><table>
          <thead><tr><th>GUEST</th><th>EMAIL</th><th>PHONE</th><th>ROOM</th><th>STAY</th><th>BOOKING STATUS</th><th>AMOUNT</th></tr></thead>
          <tbody>{data.map(r => <tr key={r.email}>
            <td><div className="person-cell"><Avatar name={r.guest}/><strong>{r.guest}</strong></div></td>
            <td>{r.email}</td><td>{r.phone}</td><td>#{r.room}</td><td>{r.checkIn} – {r.checkOut}</td><td><Status value={r.status}/></td><td className="money">{money(r.total)}</td>
          </tr>)}</tbody>
        </table></div>
      </section>
    </>;
  };

  const CheckInOut = () => (
    <>
      <Heading title="Check-in / Check-out" subtitle="Process guest arrivals and departures."/>
      <div className="stats-grid">
        <Stat title="Awaiting Check-in" value={reservations.filter(r => r.status === "Confirmed").length} icon={LogIn} color="blue" change="Confirmed bookings"/>
        <Stat title="Currently Staying" value={reservations.filter(r => r.status === "Checked In").length} icon={KeyRound} color="green" change="In-house guests"/>
        <Stat title="Checked Out" value={reservations.filter(r => r.status === "Checked Out").length} icon={LogOut} color="purple" change="Completed stays"/>
        <Stat title="Cancelled" value={reservations.filter(r => r.status === "Cancelled").length} icon={AlertCircle} color="orange" change="Cancelled bookings"/>
      </div>
      <section className="panel">
        <div className="panel-heading"><div><h3>Guest Arrivals and Departures</h3><p>Process active reservations</p></div></div>
        <div className="table-wrap"><table>
          <thead><tr><th>GUEST</th><th>ROOM</th><th>ARRIVAL</th><th>DEPARTURE</th><th>STATUS</th><th>ACTION</th></tr></thead>
          <tbody>{reservations.filter(r => ["Confirmed","Checked In"].includes(r.status)).map(r => (
            <tr key={r.id}>
              <td><div className="person-cell"><Avatar name={r.guest}/><strong>{r.guest}</strong></div></td>
              <td>#{r.room}</td><td>{r.checkIn}</td><td>{r.checkOut}</td><td><Status value={r.status}/></td>
              <td>{r.status === "Confirmed"
                ? <button className="primary-btn small-btn" onClick={() => checkIn(r)}><LogIn size={14}/> Check in</button>
                : <button className="outline-btn small-btn" onClick={() => checkOut(r)}><LogOut size={14}/> Check out</button>}
              </td>
            </tr>
          ))}</tbody>
        </table></div>
      </section>
    </>
  );

  const Housekeeping = () => (
    <>
      <Heading title="Housekeeping" subtitle="Manage room cleaning and maintenance tasks."
        action={<button className="primary-btn" onClick={() => openModal("task")}><Plus size={17}/> New Task</button>}
      />
      <div className="stats-grid">
        <Stat title="Total Tasks" value={tasks.length} icon={ClipboardList} color="purple" change="All tasks"/>
        <Stat title="Pending" value={tasks.filter(t => t.status === "Pending").length} icon={Clock} color="orange" change="Waiting for staff"/>
        <Stat title="In Progress" value={tasks.filter(t => t.status === "In Progress").length} icon={Brush} color="blue" change="Currently working"/>
        <Stat title="Completed" value={tasks.filter(t => t.status === "Completed").length} icon={CheckCircle} color="green" change="Finished tasks"/>
      </div>
      <section className="panel">
        <div className="panel-heading"><div><h3>Housekeeping Task List</h3><p>Update tasks and room readiness</p></div></div>
        <div className="table-wrap"><table>
          <thead><tr><th>ROOM</th><th>TASK</th><th>ASSIGNED TO</th><th>PRIORITY</th><th>STATUS</th><th>UPDATE</th></tr></thead>
          <tbody>{tasks.map(t => (
            <tr key={t.id}><td><strong>#{t.room}</strong></td><td>{t.task}</td><td>{t.assigned}</td><td><Status value={t.priority}/></td><td><Status value={t.status}/></td>
              <td><select className="select-filter" value={t.status} onChange={e => {
                setTasks(old => old.map(x => x.id === t.id ? {...x,status:e.target.value} : x));
                if (e.target.value === "Completed") {
                  const room = rooms.find(r => r.number === t.room);
                  if (room) updateRoom(room.id,"Available");
                }
                notify("Task status updated");
              }}><option>Pending</option><option>In Progress</option><option>Completed</option></select></td>
            </tr>
          ))}</tbody>
        </table></div>
      </section>
    </>
  );

  const Payments = () => (
    <>
      <Heading title="Payments" subtitle="Track reservations, invoices, and guest payments."/>
      <div className="stats-grid">
        <Stat title="Total Revenue" value={money(revenue)} icon={DollarSign} color="green" change="Paid reservations"/>
        <Stat title="Pending Payments" value={money(reservations.filter(r => r.payment === "Pending" && r.status !== "Cancelled").reduce((s,r) => s + Number(r.total),0))} icon={Clock} color="orange" change="Awaiting payment"/>
        <Stat title="Paid Bookings" value={reservations.filter(r => r.payment === "Paid").length} icon={CheckCircle} color="purple" change="Recorded payments"/>
        <Stat title="Total Reservations" value={reservations.length} icon={CalendarDays} color="blue" change="All booking records"/>
      </div>
      <section className="panel">
        <div className="panel-heading"><div><h3>Payment Records</h3><p>Reservation payment details</p></div></div>
        <div className="table-wrap"><table>
          <thead><tr><th>GUEST</th><th>RESERVATION ID</th><th>ROOM</th><th>AMOUNT</th><th>PAYMENT STATUS</th><th>ACTION</th></tr></thead>
          <tbody>{reservations.filter(r => r.status !== "Cancelled").map(r => (
            <tr key={r.id}><td><div className="person-cell"><Avatar name={r.guest}/><strong>{r.guest}</strong></div></td><td>#{r.id}</td><td>#{r.room}</td><td className="money">{money(r.total)}</td><td><Status value={r.payment}/></td>
              <td>{r.payment === "Pending" ? <button className="primary-btn small-btn" onClick={() => updatePayment(r.id)}><Check size={14}/> Record payment</button> : <span className="paid-label"><CheckCircle size={14}/> Paid</span>}</td>
            </tr>
          ))}</tbody>
        </table></div>
      </section>
      <p className="notice"><AlertCircle size={16}/> Demo payment tracking only. No real payment gateway is connected.</p>
    </>
  );

  const Staff = () => (
    <>
      <Heading title="Staff Management" subtitle="Manage hotel employees and departments."
        action={<button className="primary-btn" onClick={() => openModal("staff")}><Plus size={17}/> Add Staff</button>}
      />
      <section className="panel">
        <div className="toolbar"><div className="search-box"><Search size={16}/><input placeholder="Search staff..." value={search} onChange={e => setSearch(e.target.value)}/></div></div>
        <div className="table-wrap"><table>
          <thead><tr><th>EMPLOYEE</th><th>POSITION</th><th>DEPARTMENT</th><th>PHONE</th><th>STATUS</th><th>ACTIONS</th></tr></thead>
          <tbody>{staff.filter(s => [s.name,s.role,s.department].join(" ").toLowerCase().includes(search.toLowerCase())).map(s => (
            <tr key={s.id}><td><div className="person-cell"><Avatar name={s.name}/><strong>{s.name}</strong></div></td><td>{s.role}</td><td>{s.department}</td><td>{s.phone}</td><td><Status value={s.status}/></td>
              <td><div className="actions"><button onClick={() => openModal("staff",s)}><Edit size={15}/></button><button onClick={() => {setStaff(old => old.filter(x => x.id !== s.id));notify("Staff removed");}}><Trash2 size={15}/></button></div></td>
            </tr>
          ))}</tbody>
        </table></div>
      </section>
    </>
  );

  const renderPage = () => {
    switch (page) {
      case "Dashboard": return <Dashboard/>;
      case "Rooms": return <Rooms/>;
      case "Reservations": return <Reservations/>;
      case "Guests": return <Guests/>;
      case "Check-in / Check-out": return <CheckInOut/>;
      case "Housekeeping": return <Housekeeping/>;
      case "Payments": return <Payments/>;
      case "Staff": return <Staff/>;
      default: return <Dashboard/>;
    }
  };

  return (
    <div className="app-shell">
      {sidebarOpen && <div className="overlay" onClick={() => setSidebarOpen(false)}/>}
      <aside className={"sidebar " + (sidebarOpen ? "sidebar-open" : "")}>
        <div className="brand">
          <div className="brand-icon"><Building2 size={22}/></div>
          <span>stay<span>ease.</span></span>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)}><X/></button>
        </div>
        <div className="hotel-switch"><div className="hotel-symbol">SE</div><div><strong>Grand Stay Hotel</strong><small>Hotel Management</small></div><ChevronDown size={15}/></div>
        <nav>{menu.map(group => (
          <div className="nav-group" key={group.section}>
            <div className="nav-label">{group.section}</div>
            {group.items.map(([name, Icon]) => (
              <button key={name} className={"nav-item " + (page === name ? "active" : "")} onClick={() => {setPage(name);setSearch("");setFilter("All");setSidebarOpen(false);}}>
                <Icon size={19}/><span>{name}</span>
                {name === "Reservations" && <small>{reservations.filter(r => r.status === "Confirmed").length}</small>}
              </button>
            ))}
          </div>
        ))}</nav>
        <div className="sidebar-bottom">
          <div className="sidebar-user"><Avatar name="Alex Morgan"/><div><strong>Alex Morgan</strong><small>Administrator</small></div></div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left"><button className="menu-toggle" onClick={() => setSidebarOpen(true)}><Menu/></button><div className="breadcrumb">Pages <span>/</span> <strong>{page}</strong></div></div>
          <div className="topbar-right">
            <div className="global-search"><Search size={16}/><input placeholder="Search..." value={search} onChange={e => {setSearch(e.target.value);if (page !== "Rooms" && page !== "Reservations" && page !== "Guests" && page !== "Staff") setPage("Reservations");}}/></div>
            <button className="icon-btn" onClick={() => notify("You are all caught up!")}><Bell size={19}/></button>
            <div className="top-user"><Avatar name="Alex Morgan"/><div><strong>Alex Morgan</strong><small>Administrator</small></div></div>
          </div>
        </header>

        <div className="content-area">{renderPage()}</div>
        <footer className="footer"><span>© 2026 StayEase Hotel Management</span><span>Hotel operations made simpler.</span></footer>
      </main>

      {modal && <div className="modal-backdrop" onClick={closeModal}>
        <div className="modal" onClick={e => e.stopPropagation()}>
          <div className="modal-header"><div><h2>
            {modal === "room" ? (selected ? "Edit Room" : "Add New Room") :
             modal === "reservation" ? (selected ? "Edit Reservation" : "New Reservation") :
             modal === "staff" ? (selected ? "Edit Staff Member" : "Add Staff Member") : "Create Housekeeping Task"}
          </h2><p>Fill in the information below.</p></div><button className="icon-btn" onClick={closeModal}><X/></button></div>

          {modal === "room" && <form onSubmit={saveRoom}>
            <div className="form-grid">
              <label>Room Number<input name="number" required defaultValue={selected?.number} placeholder="e.g. 105"/></label>
              <label>Room Type<select name="type" defaultValue={selected?.type || "Standard"}>{["Standard","Deluxe","Suite","Executive","Presidential"].map(x => <option key={x}>{x}</option>)}</select></label>
              <label>Floor<input name="floor" type="number" min="1" required defaultValue={selected?.floor || 1}/></label>
              <label>Price per Night<input name="price" type="number" min="0" required defaultValue={selected?.price} placeholder="100"/></label>
              <label>Guest Capacity<input name="capacity" type="number" min="1" required defaultValue={selected?.capacity || 2}/></label>
              <label>Status<select name="status" defaultValue={selected?.status || "Available"}>{["Available","Occupied","Cleaning","Maintenance"].map(x => <option key={x}>{x}</option>)}</select></label>
            </div>
            <div className="modal-actions"><button type="button" className="outline-btn" onClick={closeModal}>Cancel</button><button className="primary-btn">{selected ? "Save Changes" : "Add Room"}</button></div>
          </form>}

          {modal === "reservation" && <form onSubmit={saveReservation}>
            <div className="form-grid">
              <label>Guest Name<input name="guest" required defaultValue={selected?.guest} placeholder="Full name"/></label>
              <label>Email<input name="email" type="email" required defaultValue={selected?.email} placeholder="guest@email.com"/></label>
              <label>Phone<input name="phone" required defaultValue={selected?.phone} placeholder="+1 555 0000"/></label>
              <label>Room<select name="room" required defaultValue={selected?.room || ""}><option value="">Select a room</option>{rooms.filter(r => r.status === "Available" || r.number === selected?.room).map(r => <option key={r.id} value={r.number}>{r.number} · {r.type} · {money(r.price)}/night</option>)}</select></label>
              <label>Check-in<input name="checkIn" type="date" required defaultValue={selected?.checkIn || new Date().toISOString().slice(0,10)}/></label>
              <label>Check-out<input name="checkOut" type="date" required defaultValue={selected?.checkOut}/></label>
              <label>Number of Guests<input name="guests" type="number" min="1" required defaultValue={selected?.guests || 1}/></label>
              <label>Payment Status<select name="payment" defaultValue={selected?.payment || "Pending"}><option>Pending</option><option>Paid</option></select></label>
            </div>
            <p className="form-hint">The booking amount is calculated from the room rate and number of nights.</p>
            <div className="modal-actions"><button type="button" className="outline-btn" onClick={closeModal}>Cancel</button><button className="primary-btn">{selected ? "Save Changes" : "Create Reservation"}</button></div>
          </form>}

          {modal === "staff" && <form onSubmit={saveStaff}>
            <div className="form-grid">
              <label>Full Name<input name="name" required defaultValue={selected?.name} placeholder="Employee name"/></label>
              <label>Position<input name="role" required defaultValue={selected?.role} placeholder="Job title"/></label>
              <label>Department<select name="department" defaultValue={selected?.department || "Front Desk"}>{["Management","Front Desk","Housekeeping","Restaurant","Finance","Maintenance","Security"].map(x => <option key={x}>{x}</option>)}</select></label>
              <label>Phone<input name="phone" defaultValue={selected?.phone} placeholder="+1 555 0000"/></label>
              <label>Status<select name="status" defaultValue={selected?.status || "Active"}><option>Active</option><option>On Leave</option><option>Inactive</option></select></label>
            </div>
            <div className="modal-actions"><button type="button" className="outline-btn" onClick={closeModal}>Cancel</button><button className="primary-btn">Save Staff</button></div>
          </form>}

          {modal === "task" && <form onSubmit={saveTask}>
            <div className="form-grid">
              <label>Room<select name="room" required>{rooms.map(r => <option key={r.id}>{r.number}</option>)}</select></label>
              <label>Task<input name="task" required placeholder="e.g. Deep cleaning"/></label>
              <label>Assigned To<select name="assigned">{["Unassigned",...staff.map(s => s.name)].map(x => <option key={x}>{x}</option>)}</select></label>
              <label>Priority<select name="priority"><option>Low</option><option>Medium</option><option>High</option></select></label>
            </div>
            <div className="modal-actions"><button type="button" className="outline-btn" onClick={closeModal}>Cancel</button><button className="primary-btn">Create Task</button></div>
          </form>}
        </div>
      </div>}
      {toast && <div className="toast"><CheckCircle size={18}/>{toast}</div>}
    </div>
  );
}

export default App;
