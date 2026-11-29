from django.test import SimpleTestCase


class SmokeModule01Tests(SimpleTestCase):
    def test_module_constant_01(self):
        self.assertTrue(1 > 0)
