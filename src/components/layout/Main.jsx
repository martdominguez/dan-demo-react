import './Main.css'
function Main() {
  return (
    <main className="main">
      <header className="topbar">
        <div>
          <p className="eyebrow">Gestion</p>
          <h1>Ejemplo</h1>
          <p className="sub">subtitulo</p>
        </div>
        <div className="actions">
          <button className="btn btn-secondary">Import</button>
          <button className="btn btn-secondary">Archive Team</button>
          <button className="btn btn-primary">Save Changes</button>
        </div>
      </header>
      <div className="dashboard">
        <section className="hero">
          <article className="card hero-main">
            <div className="head">
              <div>
                <h2>River Plate</h2>
                <p className="muted">Selected team record</p>
              </div>
              <span className="badge">Primera Division</span>
            </div>
            <p className="sub">
              A cleaner workspace for teams and roster management when the
              product needs to scale into a fuller admin suite.
            </p>
            <div className="stats">
              <div className="stat">
                <span className="muted">Short Name</span>
                <strong>RP</strong>
              </div>
              <div className="stat">
                <span className="muted">Roster</span>
                <strong>26</strong>
              </div>
              <div className="stat">
                <span className="muted">Ready</span>
                <strong>24</strong>
              </div>
              <div className="stat">
                <span className="muted">Pending</span>
                <strong>2</strong>
              </div>
            </div>
          </article>
          <article className="card">
            <div className="head">
              <div>
                <h2>Team Record</h2>
                <p className="muted">Core team attributes</p>
              </div>
            </div>
            <div className="stack">
              <label>
                Team Name
                <input type="text" defaultValue="River Plate" />
              </label>
              <div className="two">
                <label>
                  Short Name
                  <input type="text" defaultValue="RP" />
                </label>
                <label>
                  League
                  <select>
                    <option selected="">Primera Division</option>
                    <option>Primera Nacional</option>
                  </select>
                </label>
              </div>
              <div className="actions">
                <button className="btn btn-primary">Update Team</button>
                <button className="btn btn-secondary">Create New</button>
              </div>
            </div>
          </article>
        </section>
        <section className="grid">
          <aside className="card">
            <div className="head">
              <div>
                <h2>Teams</h2>
                <p className="muted">12 registered clubs</p>
              </div>
              <span className="badge">Filter</span>
            </div>
            <input className="search" type="text" placeholder="Search team" />
            <div className="team-list">
              <div className="team active">
                <strong>River Plate</strong>
                <p className="muted" style={{ marginTop: 4 }}>
                  RP · 26 players
                </p>
              </div>
              <div className="team">
                <strong>Boca Juniors</strong>
                <p className="muted" style={{ marginTop: 4 }}>
                  BOC · 25 players
                </p>
              </div>
              <div className="team">
                <strong>Racing Club</strong>
                <p className="muted" style={{ marginTop: 4 }}>
                  RAC · 24 players
                </p>
              </div>
            </div>
          </aside>
          <main className="card">
            <div className="head">
              <div>
                <h2>Roster</h2>
                <p className="muted">Players assigned to the selected team</p>
              </div>
              <span className="status-green">Synced</span>
            </div>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Player</th>
                  <th>Position</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>
                    <strong>Franco Armani</strong>
                  </td>
                  <td>Goalkeeper</td>
                  <td>
                    <span className="status-green">Ready</span>
                  </td>
                  <td>
                    <span className="badge">Edit</span>
                  </td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>
                    <strong>Paulo Diaz</strong>
                  </td>
                  <td>Defender</td>
                  <td>
                    <span className="status-green">Ready</span>
                  </td>
                  <td>
                    <span className="badge">Edit</span>
                  </td>
                </tr>
                <tr>
                  <td>10</td>
                  <td>
                    <strong>Manuel Lanzini</strong>
                  </td>
                  <td>Midfielder</td>
                  <td>
                    <span className="status-amber">Review</span>
                  </td>
                  <td>
                    <span className="badge">Edit</span>
                  </td>
                </tr>
                <tr>
                  <td>19</td>
                  <td>
                    <strong>Claudio Echeverri</strong>
                  </td>
                  <td>Midfielder</td>
                  <td>
                    <span className="status-amber">Pending</span>
                  </td>
                  <td>
                    <span className="badge">Edit</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </main>
          <aside className="card">
            <div className="head">
              <div>
                <h2>Player Form</h2>
                <p className="muted">Add or update roster entry</p>
              </div>
            </div>
            <div className="stack">
              <div className="two">
                <label>
                  First Name
                  <input type="text" defaultValue="Claudio" />
                </label>
                <label>
                  Last Name
                  <input type="text" defaultValue="Echeverri" />
                </label>
              </div>
              <div className="two">
                <label>
                  Position
                  <select>
                    <option>Goalkeeper</option>
                    <option>Defender</option>
                    <option selected="">Midfielder</option>
                    <option>Forward</option>
                  </select>
                </label>
                <label>
                  Shirt Number
                  <input type="number" defaultValue={19} />
                </label>
              </div>
              <label>
                Assigned Team
                <select>
                  <option selected="">River Plate</option>
                  <option>Boca Juniors</option>
                </select>
              </label>
              <div className="actions">
                <button className="btn btn-primary">Save Player</button>
                <button className="btn btn-secondary">Clear</button>
              </div>
              <div className="hint">
                <strong>Why this direction</strong>
                <p className="sub">
                  Best fit if this admin will later expand into approvals, audit
                  trails, bulk workflows, and denser tables.
                </p>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
export default Main;
