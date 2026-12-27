function getInfo(req, res) {
  res.json({
    data: {
      fullName: 'Abylai Duisim',
      group: 'SE-2530',
      variant: 5,
      resource: 'events',
      endpoints: [
        'GET /',
        'GET /api/events',
        'GET /api/events/:id',
        'POST /api/events',
        'PUT /api/events/:id',
        'PATCH /api/events/:id',
        'DELETE /api/events/:id',
      ],
    },
  });
}

module.exports = { getInfo };
