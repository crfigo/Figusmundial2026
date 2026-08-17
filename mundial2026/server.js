const express = require('express');
const { Pool } = require('pg');
const path = require('path');

const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Estado inicial con los datos ya cargados
const DATOS_INICIALES = {"FWC-01":1,"FWC-05":1,"FWC-06":1,"FWC-07":1,"FWC-08":1,"FWC-09":1,"FWC-11":2,"FWC-12":1,"FWC-13":1,"FWC-14":1,"FWC-17":1,"FWC-19":1,"FWC-20":1,"MEX-01":2,"MEX-04":2,"MEX-05":2,"MEX-06":1,"MEX-09":2,"MEX-10":1,"MEX-12":3,"MEX-13":2,"MEX-15":1,"MEX-16":1,"MEX-18":2,"MEX-20":2,"RSA-01":3,"RSA-02":1,"RSA-03":2,"RSA-04":2,"RSA-05":2,"RSA-10":2,"RSA-09":1,"RSA-08":1,"RSA-07":2,"RSA-06":2,"RSA-11":2,"RSA-13":2,"RSA-14":2,"RSA-15":3,"RSA-16":2,"RSA-18":3,"RSA-19":2,"RSA-20":3,"KOR-01":2,"KOR-02":2,"KOR-03":2,"KOR-06":4,"KOR-07":1,"KOR-08":2,"KOR-09":1,"KOR-11":1,"KOR-13":3,"KOR-14":1,"KOR-15":1,"KOR-16":1,"KOR-17":1,"KOR-18":1,"KOR-19":1,"CZE-01":1,"CZE-02":1,"CZE-03":3,"CZE-04":1,"CZE-05":2,"CZE-06":3,"CZE-07":1,"CZE-08":2,"CZE-10":2,"CZE-11":3,"CZE-12":2,"CZE-13":1,"CZE-15":2,"CZE-16":2,"CZE-17":3,"CZE-19":2,"CZE-20":1,"CAN-01":1,"CAN-02":1,"CAN-03":3,"CAN-04":1,"CAN-06":2,"CAN-07":3,"CAN-08":1,"CAN-09":2,"CAN-10":2,"CAN-11":2,"CAN-12":1,"CAN-13":1,"CAN-15":1,"CAN-16":1,"CAN-18":1,"CAN-19":2,"CAN-20":1,"BIH-01":1,"BIH-02":1,"BIH-04":1,"BIH-06":2,"BIH-08":1,"BIH-09":1,"BIH-10":1,"BIH-15":1,"BIH-14":2,"BIH-13":2,"BIH-12":1,"BIH-11":1,"BIH-16":2,"BIH-17":1,"BIH-18":1,"BIH-19":4,"BIH-20":2,"QAT-01":1,"QAT-02":1,"QAT-05":3,"QAT-10":3,"QAT-08":1,"QAT-07":1,"QAT-06":1,"QAT-11":2,"QAT-13":1,"QAT-14":3,"QAT-15":2,"QAT-20":2,"QAT-19":3,"QAT-18":3,"QAT-17":1,"QAT-16":3,"SUI-02":1,"SUI-03":2,"SUI-04":5,"SUI-05":2,"SUI-06":2,"SUI-07":3,"SUI-08":2,"SUI-09":1,"SUI-10":2,"SUI-15":2,"SUI-14":1,"SUI-13":1,"SUI-12":3,"SUI-11":1,"SUI-16":3,"SUI-18":2,"SUI-19":2,"SUI-20":3,"BRA-01":1,"BRA-02":1,"BRA-03":1,"BRA-04":1,"BRA-05":1,"BRA-06":1,"BRA-08":1,"BRA-12":1,"BRA-14":1,"BRA-15":2,"BRA-20":1,"BRA-19":2,"BRA-18":2,"BRA-17":1,"BRA-16":2,"MAR-01":1,"MAR-02":1,"MAR-04":2,"MAR-05":2,"MAR-10":2,"MAR-09":2,"MAR-08":2,"MAR-07":1,"MAR-06":2,"MAR-11":1,"MAR-12":1,"MAR-13":2,"MAR-15":4,"MAR-20":4,"MAR-19":3,"MAR-16":1,"HAI-01":1,"HAI-03":1,"HAI-14":1,"HAI-15":1,"HAI-17":1,"HAI-19":2,"HAI-20":1,"SCO-01":1,"SCO-03":2,"SCO-05":2,"SCO-06":3,"SCO-07":2,"SCO-08":1,"SCO-09":5,"SCO-10":2,"SCO-12":1,"SCO-13":2,"SCO-14":4,"SCO-15":2,"SCO-18":3,"SCO-19":1,"SCO-20":1,"USA-01":2,"USA-02":3,"USA-03":2,"USA-04":1,"USA-10":1,"USA-05":1,"USA-08":1,"USA-07":2,"USA-06":1,"USA-11":2,"USA-12":1,"USA-13":1,"USA-15":1,"USA-20":3,"USA-19":1,"USA-16":2,"PAR-01":2,"PAR-02":2,"PAR-03":1,"PAR-06":3,"PAR-07":3,"PAR-09":1,"PAR-10":3,"PAR-11":3,"PAR-12":1,"PAR-13":2,"PAR-15":3,"PAR-20":2,"PAR-17":1,"PAR-16":2,"AUS-01":2,"AUS-02":1,"AUS-03":1,"AUS-04":3,"AUS-06":3,"AUS-07":4,"AUS-08":1,"AUS-09":3,"AUS-10":2,"AUS-11":3,"AUS-13":1,"AUS-14":2,"AUS-15":2,"AUS-20":2,"AUS-19":1,"AUS-18":2,"AUS-16":4,"TUR-01":2,"TUR-03":3,"TUR-04":1,"TUR-05":1,"TUR-10":3,"TUR-09":2,"TUR-08":3,"TUR-07":1,"TUR-06":3,"TUR-12":2,"TUR-15":2,"TUR-17":1,"TUR-18":1,"TUR-19":3,"GER-01":1,"GER-02":1,"GER-04":2,"GER-05":2,"GER-09":1,"GER-08":1,"GER-07":2,"GER-06":1,"GER-12":1,"GER-13":1,"GER-15":1,"GER-18":1,"GER-19":1,"CUW-01":4,"CUW-04":2,"CUW-05":1,"CUW-08":2,"CUW-09":1,"CUW-12":2,"CUW-13":2,"CUW-14":1,"CUW-16":2,"CUW-17":1,"CUW-18":1,"CUW-19":1,"CIV-02":1,"CIV-03":1,"CIV-04":2,"CIV-05":1,"CIV-06":2,"CIV-08":3,"CIV-09":1,"CIV-12":1,"CIV-13":1,"CIV-14":1,"CIV-15":3,"CIV-16":1,"CIV-17":2,"CIV-18":3,"CIV-19":1,"CIV-20":2,"ECU-01":1,"ECU-02":1,"ECU-04":2,"ECU-05":2,"ECU-08":2,"ECU-11":1,"ECU-12":1,"ECU-13":2,"ECU-15":1,"ECU-14":1,"ECU-19":1,"ECU-18":1,"ECU-17":2,"ECU-16":1,"ECU-20":1,"NED-01":1,"NED-02":1,"NED-03":1,"NED-04":3,"NED-05":3,"NED-10":1,"NED-09":2,"NED-08":3,"NED-07":2,"NED-11":2,"NED-12":2,"NED-14":3,"NED-15":1,"NED-20":1,"NED-19":2,"NED-17":2,"JAP-02":1,"JAP-03":2,"JAP-07":1,"JAP-08":2,"JAP-09":1,"JAP-11":1,"JAP-12":3,"JAP-13":2,"JAP-14":2,"JAP-15":2,"JAP-17":2,"JAP-18":2,"SWE-01":1,"SWE-02":1,"SWE-03":2,"SWE-04":2,"SWE-05":2,"SWE-06":1,"SWE-07":1,"SWE-08":2,"SWE-10":1,"SWE-15":1,"SWE-14":2,"SWE-13":2,"SWE-12":2,"SWE-11":3,"SWE-16":1,"SWE-19":1,"SWE-20":2,"TUN-01":2,"TUN-02":1,"TUN-03":2,"TUN-04":1,"TUN-05":2,"TUN-10":1,"TUN-08":5,"TUN-07":1,"TUN-06":1,"TUN-12":5,"TUN-13":1,"TUN-14":2,"TUN-15":3,"TUN-19":1,"TUN-18":4,"TUN-17":4,"TUN-16":2,"BEL-02":2,"BEL-03":3,"BEL-04":2,"BEL-05":1,"BEL-06":2,"BEL-07":2,"BEL-08":1,"BEL-09":1,"BEL-10":3,"BEL-11":2,"BEL-12":3,"BEL-15":2,"BEL-16":1,"BEL-17":2,"BEL-19":1,"EGY-01":2,"EGY-02":3,"EGY-03":1,"EGY-05":2,"EGY-10":1,"EGY-07":1,"EGY-06":2,"EGY-11":3,"EGY-12":1,"EGY-13":2,"EGY-18":1,"EGY-19":2,"IRN-01":3,"IRN-02":1,"IRN-03":3,"IRN-05":2,"IRN-10":1,"IRN-09":1,"IRN-07":2,"IRN-11":1,"IRN-13":3,"IRN-14":1,"IRN-15":1,"IRN-20":1,"IRN-19":1,"IRN-18":1,"IRN-16":1,"NZL-02":1,"NZL-04":1,"NZL-05":1,"NZL-08":1,"NZL-11":1,"NZL-12":2,"NZL-13":1,"NZL-14":1,"NZL-15":1,"NZL-17":1,"NZL-18":1,"NZL-19":1,"ESP-03":1,"ESP-04":2,"ESP-05":1,"ESP-06":1,"ESP-08":2,"ESP-09":1,"ESP-10":1,"ESP-14":1,"ESP-16":1,"ESP-18":3,"CPV-01":2,"CPV-02":1,"CPV-03":2,"CPV-04":1,"CPV-05":2,"CPV-10":2,"CPV-09":1,"CPV-08":1,"CPV-07":2,"CPV-06":1,"CPV-11":2,"CPV-12":1,"CPV-13":2,"CPV-14":2,"CPV-15":1,"CPV-19":1,"CPV-18":1,"CPV-17":2,"CPV-16":1,"KSA-02":1,"KSA-03":1,"KSA-04":2,"KSA-06":2,"KSA-08":1,"KSA-09":1,"KSA-14":2,"KSA-12":1,"KSA-11":3,"KSA-16":2,"KSA-17":2,"KSA-18":1,"KSA-19":2,"KSA-20":2,"KSA-15":2,"URU-01":2,"URU-02":1,"URU-03":3,"URU-04":1,"URU-05":3,"URU-10":1,"URU-09":2,"URU-08":1,"URU-07":2,"URU-06":3,"URU-11":1,"URU-12":2,"URU-13":2,"URU-15":2,"URU-19":1,"URU-18":3,"URU-17":2,"URU-16":1,"FRA-03":2,"FRA-04":1,"FRA-07":1,"FRA-08":2,"FRA-10":1,"FRA-11":3,"FRA-12":2,"FRA-13":1,"FRA-15":2,"FRA-16":1,"FRA-19":2,"FRA-20":1,"SEN-01":1,"SEN-03":1,"SEN-04":3,"SEN-05":3,"SEN-06":1,"SEN-07":1,"SEN-08":2,"SEN-09":1,"SEN-10":2,"SEN-11":2,"SEN-12":3,"SEN-14":1,"SEN-16":2,"SEN-18":1,"SEN-19":3,"SEN-20":1,"NOR-01":2,"NOR-02":1,"NOR-03":1,"NOR-04":1,"NOR-05":2,"NOR-10":2,"NOR-09":2,"NOR-08":1,"NOR-06":2,"NOR-12":2,"NOR-13":3,"NOR-14":2,"NOR-20":1,"NOR-19":1,"NOR-18":1,"NOR-17":2,"NOR-16":1,"IRQ-01":1,"IRQ-02":2,"IRQ-03":1,"IRQ-04":1,"IRQ-09":2,"IRQ-08":2,"IRQ-07":1,"IRQ-06":2,"IRQ-12":1,"IRQ-13":1,"IRQ-14":2,"IRQ-15":2,"IRQ-17":1,"IRQ-18":1,"IRQ-19":2,"ARG-04":2,"ARG-01":1,"ARG-05":2,"ARG-06":1,"ARG-07":1,"ARG-08":3,"ARG-09":2,"ARG-10":1,"ARG-12":3,"ARG-13":1,"ARG-14":1,"ARG-15":3,"ARG-19":2,"ARG-18":1,"ARG-17":2,"ARG-16":1,"ALG-03":3,"ALG-04":1,"ALG-05":1,"ALG-07":2,"ALG-06":1,"ALG-10":1,"ALG-11":3,"ALG-12":1,"ALG-13":3,"ALG-15":1,"ALG-20":2,"ALG-19":1,"ALG-17":1,"ALG-16":2,"AUT-01":1,"AUT-03":2,"AUT-04":1,"AUT-05":2,"AUT-07":1,"AUT-08":1,"AUT-09":3,"AUT-11":2,"AUT-12":1,"AUT-13":1,"AUT-14":2,"AUT-15":2,"AUT-19":1,"AUT-18":2,"AUT-17":1,"AUT-16":3,"JOR-02":1,"JOR-05":1,"JOR-09":1,"JOR-14":2,"JOR-15":1,"JOR-17":1,"JOR-18":1,"JOR-19":2,"POR-01":1,"POR-05":1,"POR-04":3,"POR-07":2,"POR-09":1,"POR-10":1,"POR-11":1,"POR-12":1,"POR-13":1,"POR-14":1,"POR-15":3,"POR-16":2,"POR-17":1,"POR-18":1,"POR-20":2,"COL-01":1,"COL-02":2,"COL-03":4,"COL-05":2,"COL-06":3,"COL-07":3,"COL-09":2,"COL-10":2,"COL-11":2,"COL-13":1,"COL-15":1,"COL-16":1,"COL-17":1,"COL-18":1,"COL-19":3,"COL-20":2,"UZB-03":1,"UZB-04":2,"UZB-05":3,"UZB-07":2,"UZB-08":3,"UZB-10":2,"UZB-12":2,"UZB-13":1,"UZB-15":2,"UZB-17":2,"UZB-19":3,"COD-01":2,"COD-02":3,"COD-04":1,"COD-05":3,"COD-06":1,"COD-08":1,"COD-09":2,"COD-12":1,"COD-13":1,"COD-14":2,"COD-19":1,"COD-20":3,"COD-18":2,"ENG-01":4,"ENG-03":1,"ENG-02":1,"ENG-04":1,"ENG-06":1,"ENG-07":2,"ENG-08":2,"ENG-10":1,"ENG-11":3,"ENG-15":1,"ENG-16":2,"ENG-18":1,"ENG-19":1,"ENG-20":1,"CRO-01":3,"CRO-02":3,"CRO-03":1,"CRO-04":2,"CRO-05":1,"CRO-06":3,"CRO-07":2,"CRO-08":2,"CRO-10":1,"CRO-12":1,"CRO-17":1,"CRO-18":1,"CRO-19":1,"GHA-01":1,"GHA-04":1,"GHA-05":1,"GHA-06":1,"GHA-07":1,"GHA-08":3,"GHA-09":1,"GHA-10":1,"GHA-11":2,"GHA-12":2,"GHA-13":1,"GHA-14":1,"GHA-15":1,"GHA-16":4,"GHA-17":2,"GHA-18":1,"PAN-02":1,"PAN-03":3,"PAN-04":2,"PAN-05":1,"PAN-06":1,"PAN-08":1,"PAN-09":1,"PAN-11":1,"PAN-12":2,"PAN-14":1,"PAN-15":1,"PAN-20":2,"PAN-19":1,"PAN-18":2,"PAN-17":1,"PAN-16":4,"PAN-10":2,"CUW-20":1,"ENG-13":1,"COL-14":1,"UZB-01":1,"GER-16":1,"HAI-13":1,"JAP-19":1,"SWE-18":1,"MAR-18":1,"CRO-11":1,"UZB-09":1,"UZB-14":1,"BEL-20":1,"PAR-05":1,"KOR-12":1,"BRA-13":1,"JAP-05":1,"QAT-04":1,"GER-11":1,"CUW-11":1,"NED-13":1,"FRA-09":1,"FRA-14":1,"IRQ-11":1,"IRQ-16":1,"IRQ-20":1,"NOR-15":1,"KOR-04":1,"POR-19":1,"CRO-13":1,"FWC-02":1,"GER-03":1,"SCO-04":1};

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

async function initDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS album (
      id INTEGER PRIMARY KEY,
      data JSONB NOT NULL DEFAULT '{}'
    )
  `);
  const existe = await pool.query('SELECT id FROM album WHERE id = 1');
  if (existe.rows.length === 0) {
    await pool.query('INSERT INTO album (id, data) VALUES (1, $1)', [JSON.stringify(DATOS_INICIALES)]);
    console.log('Base de datos inicializada con datos existentes.');
  }
}

app.get('/api/state', async (req, res) => {
  try {
    const result = await pool.query('SELECT data FROM album WHERE id = 1');
    res.json(result.rows[0]?.data || {});
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error al leer datos' });
  }
});

app.post('/api/state', async (req, res) => {
  try {
    await pool.query('UPDATE album SET data = $1 WHERE id = 1', [JSON.stringify(req.body)]);
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error al guardar datos' });
  }
});

const PORT = process.env.PORT || 3000;

async function start() {
  await initDB();
  app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
}

start().catch(console.error);
