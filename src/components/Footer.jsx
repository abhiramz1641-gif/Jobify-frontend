import React from 'react'

const Footer = () => {
  return (
    <div>

      <footer className="bg-white border-top py-5 mt-5 container-fluid">
        <div className="container">
          <div className="row gy-4">
            {/* Account Section */}
            <div className="col-6 col-md-3">
              <h5 className="fw-semibold mb-3">Account</h5>
              <ul className="list-unstyled text-muted">
                <li><a href="#" className="text-decoration-none text-muted">Hiring</a></li>
                <li><a href="#" className="text-decoration-none text-muted">Job Accounts</a></li>
                <li><a href="#" className="text-decoration-none text-muted">Commodities</a></li>
              </ul>
            </div>

            {/* Help Section */}
            <div className="col-6 col-md-3">
              <h5 className="fw-semibold mb-3">Help</h5>
              <ul className="list-unstyled text-muted">
                <li><a href="#" className="text-decoration-none text-muted">Customer Help</a></li>
                <li><a href="#" className="text-decoration-none text-muted">Community</a></li>
              </ul>
            </div>

            {/* Finance Section */}
            <div className="col-6 col-md-2">
              <h5 className="fw-semibold mb-3">Finance</h5>
              <ul className="list-unstyled text-muted">
                <li><a href="#" className="text-decoration-none text-muted">Cards</a></li>
                <li><a href="#" className="text-decoration-none text-muted">Linked Accounts</a></li>
              </ul>
            </div>

            {/* Company Section */}
            <div className="col-6 col-md-2">
              <h5 className="fw-semibold mb-3">Company</h5>
              <ul className="list-unstyled text-muted">
                <li><a href="#" className="text-decoration-none text-muted">About Us</a></li>
                <li><a href="#" className="text-decoration-none text-muted">Contact</a></li>
                <li><a href="#" className="text-decoration-none text-muted">Career</a></li>
              </ul>
            </div>

            {/* Brand Section */}
            <div className="col-12 col-md-2 text-md-end">
              <h3 className="fw-bold text-dark mb-3">JOBIFY</h3>
              <p className="small text-muted mb-3">
                181 Bay Street<br />
                Bay Wellington Tower, Suite 292<br />
                Toronto, Ontario<br />
                M5J 2T3
              </p>
              <div className="d-flex align-items-center justify-content-md-end justify-content-start gap-2">
                <img
                  src="https://flagcdn.com/w20/gb.png"
                  alt="UK Flag"
                  style={{ width: "20px", height: "14px" }}
                />
                <small className="text-muted">English (UK)</small>
              </div>
            </div>
          </div>
        </div>
      </footer>


    </div>
  )
}

export default Footer