from django.test import SimpleTestCase


class SmokeModule04Tests(SimpleTestCase):
    def test_module_constant_04(self):
        self.assertTrue(4 > 0)
