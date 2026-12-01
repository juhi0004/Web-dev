mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
    container: 'map',
    center: coordinates,
    zoom: 9
});

const marker = new mapboxgl.Marker({ color: "red" })
    .setLngLat(coordinates)
    .setPopup(
        new mapboxgl.Popup({
            offset: 25,
            className: 'my-class'
        })
        .setHTML(`
            <h4>${listingLocation}</h4>
            <p>Exact Location provided after booking</p>
        `)
    )
    .addTo(map);