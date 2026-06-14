import React from "react";

function DataTable({ columns, data }) {
  const styles = {
    container: {
      width: "100%",
      overflowX: "auto",
      backgroundColor: "#ffffff",
      borderRadius: "10px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      marginTop: "20px",
    },

    table: {
      width: "100%",
      borderCollapse: "collapse",
    },

    th: {
      backgroundColor: "#1e40af",
      color: "#ffffff",
      padding: "12px",
      textAlign: "left",
      borderBottom: "2px solid #ddd",
    },

    td: {
      padding: "12px",
      borderBottom: "1px solid #ddd",
    },

    row: {
      transition: "0.2s",
    },

    noData: {
      textAlign: "center",
      padding: "20px",
      color: "#666",
    },
  };

  return (
    <div style={styles.container}>
      <table style={styles.table}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.field} style={styles.th}>
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((row, index) => (
              <tr key={index} style={styles.row}>
                {columns.map((column) => (
                  <td key={column.field} style={styles.td}>
                    {row[column.field]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                style={styles.noData}
              >
                No Data Available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;