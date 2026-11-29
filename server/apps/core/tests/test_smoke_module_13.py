from django.test import SimpleTestCase


class SmokeModule13Tests(SimpleTestCase):
    def test_module_constant_13(self):
        self.assertTrue(13 > 0)
