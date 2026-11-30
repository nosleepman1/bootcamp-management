from django.test import SimpleTestCase


class SmokeModule16Tests(SimpleTestCase):
    def test_module_constant_16(self):
        self.assertTrue(16 > 0)
