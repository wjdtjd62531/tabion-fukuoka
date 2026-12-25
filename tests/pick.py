"""Choosing the trip's dates in the calendar of question 2, the way a family does: the first day, then the last."""
def pick_dates(p,first,last=None):
    for day in (first,last or first):
        while not p.locator(f'[data-pick="{day}"]').count():
            shown=p.locator('[data-pick]').first.get_attribute('data-pick')
            p.click('[data-week="28"]' if day>shown else '[data-week="-28"]')
        p.click(f'[data-pick="{day}"]')
