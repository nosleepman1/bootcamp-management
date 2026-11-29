from django.test import SimpleTestCase


class SmokeModule05Tests(SimpleTestCase):
    def test_module_constant_05(self):
        self.assertTrue(5 > 0)
