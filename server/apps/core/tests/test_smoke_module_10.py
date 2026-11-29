from django.test import SimpleTestCase


class SmokeModule10Tests(SimpleTestCase):
    def test_module_constant_10(self):
        self.assertTrue(10 > 0)
