from django.test import SimpleTestCase


class SmokeModule17Tests(SimpleTestCase):
    def test_module_constant_17(self):
        self.assertTrue(17 > 0)
