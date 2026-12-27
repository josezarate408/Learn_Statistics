# Shared look for the illustrated pages
library(ggplot2)
suppressPackageStartupMessages(library(tidyverse))   # dplyr, tidyr, readr and the pipe-friendly tools
knitr::opts_chunk$set(dev = "ragg_png", fig.width = 4.8, fig.height = 3.4)
cream <- "#fffdf3"
theme_set(theme_minimal(base_size = 17, base_family = "Comic Relief") +
  theme(panel.grid.minor = element_blank(), plot.background = element_rect(fill = cream, colour = NA)))
blue <- "#2f86b8"; orange <- "#e07b00"; green <- "#1f9d55"; grey <- "#9aa5b1"; purple <- "#8a4fd3"; red <- "#d64545"
f <- function(x, k = 2) gsub("-", "\u2212", formatC(x, format = "f", digits = k))
pc <- function(x, k = 0) paste0(formatC(100 * x, format = "f", digits = k), "%")
lab <- function(x, y, label, colour = "#323232", size = 4.6, ...) annotate("text", x = x, y = y, label = label, colour = colour, family = "Comic Relief", size = size, ...)
arr <- function(x, y, xend, yend, colour = "#323232", curvature = 0.3, linetype = 2) annotate("curve", x = x, y = y, xend = xend, yend = yend, curvature = curvature, linetype = linetype, colour = colour, arrow = arrow(length = unit(.08, "in")))
survey <- read.csv("school_survey.csv")
survey$condition <- factor(survey$condition, levels = c("control", "CRMHL"))
nz <- function(x, k = 2) sub("^(\u2212?)0\\.", "\\1.", f(x, k))
pv <- function(p) if (p < .001) "< .001" else paste("=", nz(p, 3))
rp <- function(p) if (p < 1e-4) format(signif(p, 2), scientific = TRUE) else formatC(p, format = "f", digits = 3)
