import './Main.css'

function Sidebar1() {
    return (
        <aside className="sidebar">
            <div className="logo">
                <div className="logo-mark">MS</div>
                <div>
                    <strong>MiniScore</strong>
                    <p className="logo-subtitle">Admin Console</p>
                </div>
            </div>

            <div className="nav-group">
                <div className="nav-item">Overview</div>
                <div className="nav-item active">Teams & Roster</div>
                <div className="nav-item">Leagues</div>
                <div className="nav-item">Players</div>
            </div>

            <div className="sidebar-card">
                <strong>Registry health</strong>
                <p className="sidebar-card-text">
                    7 pending validations across 3 clubs. River Plate has 2 incomplete
                    player records.
                </p>
            </div>
        </aside>
    )
}

export default Sidebar1;
