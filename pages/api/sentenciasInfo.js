const oracledb = require('oracledb');
const dbConfig = require('./configBD');

export default async (req, res) => {
  try {
    const connection = await oracledb.getConnection(dbConfig);

    const query = `
      SELECT
        TO_CHAR(FIRST_LOAD_TIME, 'YYYY-MM-DD') AS Fecha,
        TO_CHAR(FIRST_LOAD_TIME, 'HH24:MI:SS') AS Hora,
        ROUND(ELAPSED_TIME / 1000000, 2) AS SESSION_CPU,
        PARSE_CALLS AS SESSIONID,
        SQL_TEXT AS ACTION_NAME
      FROM V$SQLAREA
      WHERE SQL_TEXT IS NOT NULL
      ORDER BY FIRST_LOAD_TIME DESC
      FETCH FIRST 10 ROWS ONLY
    `;

    const result = await connection.execute(query);
    await connection.close();

    const infoSentencias = result.rows.map((row) => ({
      Fecha: row[0],
      Hora: row[1],
      SESSION_CPU: row[2] ?? 0,
      SESSIONID: row[3],
      ACTION_NAME: row[4],
    }));

    res.status(200).json({ infoSentencias });
  } catch (error) {
    console.error('Error al obtener datos de sentencias:', error);
    res.status(500).json({ error: 'Error al obtener datos de sentencias' });
  }
};