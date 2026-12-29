function initMap() {
  var inputs = document.querySelectorAll('input.address');

  inputs.forEach(function (input) {
    var cmps = document.getElementById(input.name + '_components');
    var fmtd = document.querySelector('input[name="' + input.name + '_formatted"]');

    var cmpNames = [
      'country',
      'country_code',
      'locality',
      'postal_code',
      'postal_town',
      'route',
      'street_number',
      'state',
      'state_code',
      'formatted',
      'latitude',
      'longitude',
    ];

    input.addEventListener('change', function () {
      if (fmtd && input.value !== fmtd.value) {
        cmpNames.forEach(function (name) {
          var field = document.querySelector('input[name="' + input.name + '_' + name + '"]');
          if (field) {
            field.value = '';
          }
        });
      }
    });

    // Enter picks the highlighted suggestion. Don't let it also submit the form,
    // because the components are only filled in later, on place_changed.
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        event.preventDefault();
      }
    });

    var autocomplete = new google.maps.places.Autocomplete(input);
    autocomplete.addListener('place_changed', function () {
      var place = autocomplete.getPlace();
      if (!place.geometry) {
        return;
      }

      if (fmtd) {
        fmtd.value = place.formatted_address || input.value;
      }

      if (cmps) {
        var components = {
          country: '',
          country_short: '',
          locality: '',
          sublocality: '',
          postal_code: '',
          postal_town: '',
          route: '',
          street_number: '',
          administrative_area_level_1: '',
          administrative_area_level_1_short: '',
          formatted_address: place.formatted_address || '',
          lat: place.geometry.location.lat().toString(),
          lng: place.geometry.location.lng().toString(),
        };

        if (place.address_components) {
          place.address_components.forEach(function (component) {
            component.types.forEach(function (type) {
              if (components.hasOwnProperty(type)) {
                components[type] = component.long_name;
              }
              if (components.hasOwnProperty(type + '_short')) {
                components[type + '_short'] = component.short_name;
              }
            });
          });
        }

        Object.keys(components).forEach(function (key) {
          var field = cmps.querySelector('[data-geo="' + key + '"]');
          if (field) {
            field.value = components[key];
          }
        });
      }
    });
  });
}
