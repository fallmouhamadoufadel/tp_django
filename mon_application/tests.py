from django.test import TestCase


class CartePageTests(TestCase):
    def test_carte_page_displays_empty_map_area(self):
        response = self.client.get('/mon_application/carte/')

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Carte')
        self.assertContains(response, 'id="map"')
