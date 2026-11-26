function status(reequest, response) {
  response.status(200).json({ chave: "são acima da média" });
}

export default status;
