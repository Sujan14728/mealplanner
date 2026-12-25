import type { jsPDF } from 'jspdf'

import { capitalize, formatMinutes, formatServings } from '@/lib/format'
import { MEALS, slotKey, type Day } from '@/lib/week'
import type { MealType, Recipe } from '@/schemas/recipe'

type WeekPdfInput = {
  days: Day[]
  weekLabel: string
  weekStart: string
  plannedCount: number
  totalSlots: number
  getRecipe: (day: Day, meal: MealType) => Recipe | undefined
}

const PAGE = { width: 297, height: 210, margin: 12 }
const INK = '#1d2b25'
const MUTED = '#6b746f'
const BRAND = '#1f6b57'
const HEADER_FILL = '#f1eee4'
const EMPTY_BORDER = '#cfcabb'
const PT = 0.3528
const LINE = 1.2

const MEAL_COLORS: Record<MealType, { fill: string; border: string; text: string }> = {
  breakfast: { fill: '#fbefd2', border: '#ecd7a0', text: '#6b4a00' },
  lunch: { fill: '#e1f0e2', border: '#b9d9be', text: '#1f5a2b' },
  dinner: { fill: '#e5e4f6', border: '#c6c4ea', text: '#3a3a8c' },
}

const fitTitle = (doc: jsPDF, title: string, width: number, maxHeight: number) => {
  let size = 11
  let lines: string[] = []
  for (; size >= 6.5; size -= 0.5) {
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(size)
    lines = doc.splitTextToSize(title, width) as string[]
    if (lines.length * size * PT * LINE <= maxHeight) break
  }
  return { lines, size }
}

const fitDetails = (doc: jsPDF, text: string, width: number) => {
  let size = 8.2
  doc.setFont('helvetica', 'normal')
  for (; size > 6.5; size -= 0.2) {
    doc.setFontSize(size)
    if (doc.getTextWidth(text) <= width) break
  }
  return size
}

const PILL_FONT = 6.9
const PILL_HEIGHT = 4
const PILL_PAD = 1.5

const layoutPills = (doc: jsPDF, labels: string[], maxWidth: number) => {
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(PILL_FONT)
  const items: { label: string; x: number; row: number; width: number }[] = []
  let x = 0
  let row = 0
  for (const label of labels) {
    const width = doc.getTextWidth(label) + PILL_PAD * 2
    if (x > 0 && x + width > maxWidth) {
      x = 0
      row += 1
    }
    items.push({ label, x, row, width })
    x += width + 1
  }
  return { items, rows: labels.length > 0 ? row + 1 : 0 }
}

const drawHeader = (doc: jsPDF, input: WeekPdfInput) => {
  const { margin, width } = PAGE
  const top = margin

  doc.setFillColor(BRAND)
  doc.roundedRect(margin, top + 1, 12, 12, 3, 3, 'F')
  doc.setTextColor('#ffffff')
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(15)
  doc.text('M', margin + 6, top + 9.4, { align: 'center' })

  doc.setTextColor(BRAND)
  doc.setFontSize(8)
  doc.text('MISE', margin + 16, top + 4.6, { charSpace: 1.4 })
  doc.setTextColor(INK)
  doc.setFontSize(23)
  doc.text('Weekly meal plan', margin + 16, top + 12.4)

  doc.setFontSize(17)
  doc.text(input.weekLabel, width - margin, top + 6.6, { align: 'right' })
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.setTextColor(MUTED)
  doc.text(
    `${input.plannedCount} of ${input.totalSlots} meals planned`,
    width - margin,
    top + 12.4,
    { align: 'right' },
  )

  doc.setDrawColor(BRAND)
  doc.setLineWidth(0.6)
  doc.line(margin, top + 17, width - margin, top + 17)
}

const drawCell = (doc: jsPDF, recipe: Recipe | undefined, meal: MealType, box: Box) => {
  const colors = MEAL_COLORS[meal]
  const { x, y, w, h } = box

  if (!recipe) {
    doc.setLineWidth(0.25)
    doc.setDrawColor(EMPTY_BORDER)
    doc.setLineDashPattern([1.2, 1.2], 0)
    doc.roundedRect(x, y, w, h, 2.2, 2.2, 'S')
    doc.setLineDashPattern([], 0)
    return
  }

  doc.setFillColor(colors.fill)
  doc.setDrawColor(colors.border)
  doc.setLineWidth(0.25)
  doc.roundedRect(x, y, w, h, 2.2, 2.2, 'FD')

  const pad = 2.8
  const innerWidth = w - pad * 2

  const details = `${formatMinutes(recipe.cookingTimeMinutes)} · ${formatServings(recipe.servings)}`
  const detailsSize = fitDetails(doc, details, innerWidth)
  const detailsHeight = detailsSize * PT * LINE
  const pills = layoutPills(doc, recipe.diet.map(capitalize), innerWidth)
  const pillsHeight = pills.rows * (PILL_HEIGHT + 1) - (pills.rows > 0 ? 1 : 0)
  const gap = 1.8
  const metaHeight = gap + detailsHeight + (pills.rows > 0 ? gap + pillsHeight : 0)

  const title = fitTitle(doc, recipe.title, innerWidth, h - pad * 2 - metaHeight)
  const titleHeight = title.lines.length * title.size * PT * LINE
  doc.setTextColor(INK)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(title.size)
  doc.text(title.lines, x + pad, y + pad, { baseline: 'top' })

  const detailsTop = y + pad + titleHeight + gap
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(detailsSize)
  doc.setTextColor(MUTED)
  doc.text(details, x + pad, detailsTop, { baseline: 'top' })

  const pillsTop = detailsTop + detailsHeight + gap
  doc.setFontSize(PILL_FONT)
  pills.items.forEach((pill) => {
    const px = x + pad + pill.x
    const py = pillsTop + pill.row * (PILL_HEIGHT + 1)
    doc.setFillColor('#ffffff')
    doc.setDrawColor(colors.border)
    doc.setLineWidth(0.2)
    doc.roundedRect(px, py, pill.width, PILL_HEIGHT, PILL_HEIGHT / 2, PILL_HEIGHT / 2, 'FD')
    doc.setTextColor(colors.text)
    doc.text(pill.label, px + PILL_PAD, py + PILL_HEIGHT / 2 + 0.95)
  })
}

type Box = { x: number; y: number; w: number; h: number }

const drawGrid = (doc: jsPDF, input: WeekPdfInput) => {
  const { margin, width, height } = PAGE
  const gap = 2.2
  const labelWidth = 24
  const columnWidth = (width - margin * 2 - labelWidth - gap * 7) / 7
  const headerTop = margin + 22
  const headerHeight = 14
  const rowsTop = headerTop + headerHeight + gap
  const rowsBottom = height - margin - 8
  const rowHeight = (rowsBottom - rowsTop - gap * (MEALS.length - 1)) / MEALS.length

  input.days.forEach((day, index) => {
    const x = margin + labelWidth + gap + index * (columnWidth + gap)
    doc.setFillColor(HEADER_FILL)
    doc.roundedRect(x, headerTop, columnWidth, headerHeight, 2.2, 2.2, 'F')
    const centre = x + columnWidth / 2
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(7.5)
    doc.setTextColor(MUTED)
    doc.text(day.name.toUpperCase(), centre, headerTop + 5, { align: 'center', charSpace: 0.8 })
    doc.setFontSize(15)
    doc.setTextColor(INK)
    doc.text(String(day.date), centre, headerTop + 11.6, { align: 'center' })
  })

  MEALS.forEach((meal, rowIndex) => {
    const y = rowsTop + rowIndex * (rowHeight + gap)
    const colors = MEAL_COLORS[meal]

    doc.setFillColor(colors.fill)
    doc.roundedRect(margin, y, labelWidth, rowHeight, 2.2, 2.2, 'F')
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10.5)
    doc.setTextColor(colors.text)
    doc.text(capitalize(meal), margin + labelWidth / 2, y + rowHeight / 2 + 1.3, {
      align: 'center',
    })

    input.days.forEach((day, index) => {
      const x = margin + labelWidth + gap + index * (columnWidth + gap)
      drawCell(doc, input.getRecipe(day, meal), meal, { x, y, w: columnWidth, h: rowHeight })
    })
  })
}

const drawFooter = (doc: jsPDF) => {
  const { margin, width, height } = PAGE
  const printed = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  doc.setTextColor(MUTED)
  doc.text('Planned with Mise', margin, height - margin - 1)
  doc.text(`Printed ${printed}`, width - margin, height - margin - 1, { align: 'right' })
}

export const downloadWeekPdf = async (input: WeekPdfInput) => {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })
  doc.setLineHeightFactor(LINE)
  doc.setProperties({ title: `Meal plan ${input.weekLabel}`, creator: 'Mise' })

  drawHeader(doc, input)
  drawGrid(doc, input)
  drawFooter(doc)

  doc.save(`mise-meal-plan-${input.weekStart}.pdf`)
}

export const planCell = (plan: Record<string, string | undefined>, day: Day, meal: MealType) =>
  plan[slotKey(day.key, meal)]
