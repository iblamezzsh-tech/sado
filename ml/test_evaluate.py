"""Synthetic fixtures verify the evaluator, not Sado recognition accuracy."""
import unittest
from evaluate import evaluate, UNKNOWN

def clip(id, signer, split, label):
    return dict(clip_id=id, signer_id=signer, split=split, label=label, consent=True, expert_validated=True)

class TestEvaluation(unittest.TestCase):
    def setUp(self):
        self.rows = [clip("train", "a", "train", "salom"), clip("one", "b", "test", "salom"), clip("two", "c", "test", UNKNOWN)]
        self.preds = [dict(clip_id="one", prediction="salom", confidence=.9, latency_ms=20), dict(clip_id="two", prediction="salom", confidence=.2, latency_ms=40)]
    def test_abstention(self):
        r = evaluate(self.rows, self.preds)
        self.assertEqual(r["accuracy"], 1)
        self.assertEqual(r["coverage"], .5)
        self.assertEqual(r["false_accept_rate"], 0)
        self.assertEqual(r["latency_ms"]["p95"], 40)
    def test_no_leakage(self):
        with self.assertRaisesRegex(ValueError, "leakage"):
            evaluate([*self.rows, clip("leak", "a", "test", "salom")], self.preds)
    def test_missing_predictions(self):
        with self.assertRaisesRegex(ValueError, "every test clip"):
            evaluate(self.rows, self.preds[:1])
    def test_consent(self):
        self.rows[0]["consent"] = False
        with self.assertRaisesRegex(ValueError, "consented"):
            evaluate(self.rows, self.preds)

if __name__ == "__main__":
    unittest.main()
