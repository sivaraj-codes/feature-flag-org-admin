import { useRef, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { FlagDlg } from "./FlagDlg";
import { useDeleteOrgFlag, useOrgFlags } from "../../queries/flagQueries";
import styles from "./FeatureFlags.module.css";

export const FeatureFlags = () => {
  const dialogRef = useRef(null);
  const [editFlag, setEditFlag] = useState(null);

  const { data: orgFlags, isLoading } = useOrgFlags();
  const { mutate: deleteFlag } = useDeleteOrgFlag();

  const statusTemplate = ({ enabled }) => (
    <span className={`badge ${enabled ? "badge--active" : "badge--inactive"}`}>
      {enabled ? "Enabled" : "Disabled"}
    </span>
  );

  const actionsTemplate = (row) => (
    <div className={styles.tableActions}>
      <button
        type="button"
        className="btn btn--outline btn--sm"
        aria-label={`Edit flag ${row.key}`}
        onClick={() => {
          setEditFlag(row);
          dialogRef.current.showModal();
        }}
      >
        Edit
      </button>

      <button
        type="button"
        className="btn btn--danger btn--sm"
        aria-label={`Delete flag ${row.key}`}
        onClick={() => handleDelete(row._id)}
      >
        Delete
      </button>
    </div>
  );

  const handleDelete = (id) => {
    // if (!window.confirm("Delete this flag?")) return;
    deleteFlag(id);
  };

  return (
    <div className="max-content-wrapper page-card">
      <h1 className="page-title">Feature Flags</h1>

      <div className="page-actions">
        <button
          type="button"
          className="btn btn--primary"
          aria-label="Create New Feature Flag"
          onClick={() => dialogRef.current.showModal()}
        >
          + New Flag
        </button>
      </div>

      <DataTable
        value={orgFlags ?? []}
        stripedRows
        responsiveLayout="scroll"
        emptyMessage="No feature flags found. Create your first flag."
        tableStyle={{ minWidth: "50rem" }}
        dataKey="_id"
        size="large"
        rowHover
        paginator
        rows={10}
        paginatorTemplate="PrevPageLink PageLinks NextPageLink RowsPerPageDropdown"
        rowsPerPageOptions={[10, 25, 50, 100]}
        className="p-datatable-lg"
        loading={isLoading}
      >
        <Column field="key" header="Flag Key" sortable frozen />
        <Column header="Status" body={statusTemplate} />
        <Column field="action" body={actionsTemplate} />
      </DataTable>

      <FlagDlg
        ref={dialogRef}
        savedValues={editFlag}
        onClose={() => setEditFlag(null)}
      />
    </div>
  );
};
