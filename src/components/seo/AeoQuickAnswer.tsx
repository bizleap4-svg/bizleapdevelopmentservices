import React from 'react';
import styles from '@/app/services/service-page.module.css';

export interface AeoTableData {
  caption?: string;
  headers: string[];
  rows: string[][];
}

interface AeoQuickAnswerProps {
  question: string;
  answer: string;
  table?: AeoTableData;
}

export default function AeoQuickAnswer({ question, answer, table }: AeoQuickAnswerProps) {
  return (
    <section className={styles.aeoSection} aria-label="Direct Service Summary">
      <h2 className={styles.aeoHeading}>{question}</h2>
      <p className={styles.aeoAnswer}>{answer}</p>
      {table && (
        <div className={styles.tableScroll}>
          <table className={styles.aeoTable} aria-label={table.caption || question}>
            <thead>
              <tr>
                {table.headers.map((header) => (
                  <th key={header} scope="col">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) =>
                    cellIndex === 0 ? (
                      <th key={cellIndex} scope="row" style={{ background: 'transparent', whiteSpace: 'normal' }}>
                        {cell}
                      </th>
                    ) : (
                      <td key={cellIndex}>{cell}</td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
