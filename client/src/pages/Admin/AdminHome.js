import React from "react";
import Layout from "../../components/shared/Layout/Layout";
import { useSelector } from "react-redux";

const AdminHome = () => {
  const { user } = useSelector((state) => state.auth);
  return (
    <Layout>
      <div className="container">
        <div className="d-flex flex-column mt-4">
          <h1>
            Welcome Admin <i className="text-success">{user?.name}</i>
          </h1>
          <h3>Manage Blood Bank Application</h3>
          <hr />
          <p>
            As an administrator, you have the tools to manage all aspects of the Blood Bank App. You can view, update, and delete records for donors, hospitals, and organisations to ensure the smooth functioning of the platform.
          </p>
          <p>
            <strong>Key Actions:</strong>
            <ul>
              <li>
                <strong>View All Donors:</strong> Get a complete list of registered blood donors, their details, and donation history.
              </li>
              <li>
                <strong>View All Hospitals:</strong> Access a list of hospitals partnered with the blood bank and manage their requests or inventory needs.
              </li>
              <li>
                <strong>View All Organisations:</strong> Review organisations working with the blood bank for various campaigns or blood drives.
              </li>
              <li>
                <strong>Delete Records:</strong> Have the ability to remove outdated or incorrect information about donors, hospitals, or organisations to keep the database clean and efficient.
              </li>
            </ul>
          </p>
          <p>
            Use the navigation menu to access different sections for managing donors, hospitals, and organisations. Stay vigilant to ensure that the platform continues to serve its purpose efficiently and effectively.
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default AdminHome;
