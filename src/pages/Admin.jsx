import { Pencil, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useState } from "react";
import SectionTitle from "../components/SectionTitle.jsx";
import driverPhoto from "../assets/defaultdriver.png";

const emptyForm = {
  name: "",
  age: "21",
  nickname: "",
  role: "Pilot",
  number: "",
  photo: ""
};

function fileToDataUrl(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

export default function Admin({ driversStore }) {
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  async function handleFile(event) {
    const file = event.target.files[0];
    if (!file) return;
    const photo = await fileToDataUrl(file);
    setForm((current) => ({ ...current, photo }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const payload = {
      ...form,
      age: Number(form.age) || 21,
      role: form.role || "Pilot",
      photo: form.photo || driverPhoto
    };

    if (editingId) {
      driversStore.updateDriver(editingId, payload);
    } else {
      driversStore.createDriver(payload);
    }

    setForm(emptyForm);
    setEditingId(null);
  }

  function startEdit(driver) {
    setEditingId(driver.id);
    setForm({
      name: driver.name,
      age: driver.age,
      nickname: driver.nickname || "",
      role: driver.role || "Pilot",
      number: driver.number,
      photo: driver.photo
    });
  }

  return (
    <section className="page-shell admin-page">
      <SectionTitle kicker="ADMIN PANEL" title="MANAGE DRIVERS" />
      <div className="admin-layout">
        <form className="driver-form" onSubmit={handleSubmit}>
          <input required placeholder="Driver name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input required type="number" placeholder="Age" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
          <input placeholder="Nickname" value={form.nickname} onChange={(e) => setForm({ ...form, nickname: e.target.value })} />
          <input placeholder="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
          <input required placeholder="Number" value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value })} />
          <input placeholder="Photo URL" value={form.photo} onChange={(e) => setForm({ ...form, photo: e.target.value })} />
          <input type="file" accept="image/*" onChange={handleFile} />
          {form.photo && <img className="admin-preview" src={form.photo} alt="Driver preview" />}
          <button type="submit">{editingId ? <Pencil size={18} /> : <Plus size={18} />} {editingId ? "UPDATE DRIVER" : "ADD DRIVER"}</button>
        </form>

        <div className="admin-list">
          <button className="reset-button" onClick={driversStore.resetDrivers}><RotateCcw size={16} /> RESET DEFAULTS</button>
          {driversStore.items.map((driver) => (
            <article key={driver.id} className="admin-row">
              <img src={driver.photo} alt={driver.name} />
              <div>
                <h3>{driver.number} {driver.name}</h3>
                <p>{driver.age} years old · {driver.nickname || driver.role}</p>
              </div>
              <button onClick={() => startEdit(driver)} aria-label={`Edit ${driver.name}`}><Pencil size={17} /></button>
              <button onClick={() => driversStore.deleteDriver(driver.id)} aria-label={`Delete ${driver.name}`}><Trash2 size={17} /></button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
