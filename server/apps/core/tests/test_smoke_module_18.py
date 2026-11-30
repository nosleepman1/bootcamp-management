from django.test import SimpleTestCase


class SmokeModule18Tests(SimpleTestCase):
    def test_module_constant_18(self):
        self.assertTrue(18 > 0)
