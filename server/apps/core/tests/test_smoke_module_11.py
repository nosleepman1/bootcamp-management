from django.test import SimpleTestCase


class SmokeModule11Tests(SimpleTestCase):
    def test_module_constant_11(self):
        self.assertTrue(11 > 0)
