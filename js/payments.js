/* Gio Checkout — motor de simulación.
   No se conecta a bancos, tarjetas ni procesadores reales. */
(function (global) {
  "use strict";

  const outcomes = {
    approved: {
      status: "approved",
      title: "¡Pago de prueba aprobado!",
      message: "La simulación terminó correctamente. No se realizó ningún cobro.",
      symbol: "✓"
    },
    rejected: {
      status: "rejected",
      title: "Pago de prueba rechazado",
      message: "Este resultado es ficticio y sirve para probar el manejo de errores.",
      symbol: "×"
    },
    pending: {
      status: "pending",
      title: "Pago de prueba pendiente",
      message: "La simulación quedó pendiente. No existe una transacción bancaria real.",
      symbol: "…"
    }
  };

  function simulatePayment({ amount, method, outcome }) {
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("El importe de prueba no es válido.");
    }
    if (!Object.prototype.hasOwnProperty.call(outcomes, outcome)) {
      throw new Error("El resultado de prueba seleccionado no existe.");
    }

    const result = outcomes[outcome];
    return {
      ...result,
      amount,
      method: String(method || "Método de prueba"),
      reference: "DEMO-" + Date.now().toString(36).toUpperCase(),
      createdAt: new Date().toISOString(),
      simulated: true,
      realPayment: false
    };
  }

  global.GioDemoPayments = Object.freeze({ simulatePayment });
})(window);